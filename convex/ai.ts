"use node";

import { action } from "./_generated/server";
import { v } from "convex/values";
import { internal } from "./_generated/api";
import OpenAI from "openai";

export const chat = action({
  args: {
    prompt: v.string(),
    documentContent: v.string(),
    knowledgeEntries: v.array(
      v.object({
        title: v.string(),
        content: v.string(),
      })
    ),
    documentId: v.id("documents"),
    userId: v.id("users"),
  },
  handler: async (ctx, args) => {
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    let knowledgeContext = "";
    if (args.knowledgeEntries.length > 0) {
      knowledgeContext =
        "\n\nThe user has provided the following reference knowledge for this document:\n\n" +
        args.knowledgeEntries
          .map(
            (entry, i) =>
              `--- Reference ${i + 1}: ${entry.title} ---\n${entry.content}`
          )
          .join("\n\n");
    }

    let documentContext = "";
    if (args.documentContent.trim()) {
      try {
        const parsed = JSON.parse(args.documentContent);
        const textContent = extractTextFromTipTap(parsed);
        if (textContent.trim()) {
          documentContext = `\n\nThe current document content is:\n\n${textContent}`;
        }
      } catch {
        if (args.documentContent.trim()) {
          documentContext = `\n\nThe current document content is:\n\n${args.documentContent}`;
        }
      }
    }

    const systemPrompt = `You are an AI writing assistant for a document editor called ScribeX. Your role is to help the user write, edit, and improve their document.

When the user asks you to write or generate text, produce well-structured content that they can insert into their document. Use clear paragraphs and appropriate formatting.

When the user asks you to edit or improve existing text, provide the revised version.

Be concise, helpful, and match the tone and style of the existing document when possible.${knowledgeContext}${documentContext}`;

    await ctx.runMutation(internal.aiMessages.saveMessage, {
      documentId: args.documentId,
      role: "user",
      content: args.prompt,
      userId: args.userId,
    });

    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: args.prompt },
      ],
      max_tokens: 2048,
      temperature: 0.7,
    });

    const assistantMessage =
      completion.choices[0]?.message?.content ?? "I couldn't generate a response. Please try again.";

    await ctx.runMutation(internal.aiMessages.saveMessage, {
      documentId: args.documentId,
      role: "assistant",
      content: assistantMessage,
      userId: args.userId,
    });

    return assistantMessage;
  },
});

function extractTextFromTipTap(node: Record<string, unknown>): string {
  if (node.type === "text" && typeof node.text === "string") {
    return node.text;
  }

  if (Array.isArray(node.content)) {
    const parts: string[] = [];
    for (const child of node.content) {
      parts.push(extractTextFromTipTap(child as Record<string, unknown>));
    }

    if (
      node.type === "paragraph" ||
      node.type === "heading" ||
      node.type === "blockquote"
    ) {
      return parts.join("") + "\n\n";
    }
    if (node.type === "listItem") {
      return "- " + parts.join("") + "\n";
    }
    return parts.join("");
  }

  return "";
}
