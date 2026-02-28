"use client";

import { useQuery, useAction } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { useState, useRef, useEffect } from "react";
import {
  Sparkles,
  Send,
  ArrowDownToLine,
  Replace,
  Copy,
  Check,
} from "lucide-react";
import type { Editor } from "@tiptap/react";

interface AIChatSidebarProps {
  documentId: Id<"documents">;
  editor: Editor | null;
}

export default function AIChatSidebar({
  documentId,
  editor,
}: AIChatSidebarProps) {
  const messages = useQuery(api.aiMessages.listByDocument, { documentId });
  const knowledgeEntries = useQuery(api.knowledge.listByDocument, {
    documentId,
  });
  const currentUser = useQuery(api.users.currentUser);
  const chatAction = useAction(api.ai.chat);

  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || loading || !currentUser?.userId) return;

    const currentPrompt = prompt;
    setPrompt("");
    setLoading(true);

    try {
      const documentContent = editor
        ? JSON.stringify(editor.getJSON())
        : "";

      const knowledge = (knowledgeEntries ?? []).map((entry) => ({
        title: entry.title,
        content: entry.content,
      }));

      await chatAction({
        prompt: currentPrompt,
        documentContent,
        knowledgeEntries: knowledge,
        documentId,
        userId: currentUser.userId,
      });
    } catch (err) {
      console.error("AI chat error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleInsert = (text: string) => {
    if (!editor) return;
    editor.chain().focus().insertContent(text).run();
  };

  const handleReplace = (text: string) => {
    if (!editor) return;
    editor.commands.setContent(text);
  };

  const handleCopy = async (text: string, id: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="w-80 bg-warm-white border-l border-warm-gray-100 flex flex-col min-h-0 shrink-0">
      <div className="px-4 py-3 border-b border-warm-gray-100 flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-accent" />
        <h3 className="font-[family-name:var(--font-display)] font-semibold text-warm-gray-900 text-sm">
          AI Assistant
        </h3>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {messages === undefined ? (
          <div className="space-y-3">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="p-3 rounded-xl bg-warm-gray-50 animate-pulse"
              >
                <div className="h-3 bg-warm-gray-100 rounded w-full mb-2" />
                <div className="h-3 bg-warm-gray-100 rounded w-3/4" />
              </div>
            ))}
          </div>
        ) : messages.length === 0 ? (
          <div className="p-4 text-center mt-8">
            <Sparkles className="w-8 h-8 text-warm-gray-300 mx-auto mb-3" />
            <p className="text-warm-gray-400 text-sm">
              Ask the AI to help you write, edit, or improve your document.
            </p>
            <p className="text-warm-gray-400 text-xs mt-2">
              Knowledge entries are automatically included as context.
            </p>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg._id}
              className={`rounded-xl p-3 ${
                msg.role === "user"
                  ? "bg-accent/10 ml-4"
                  : "bg-warm-gray-50 mr-2"
              }`}
            >
              <div className="flex items-center gap-1.5 mb-1.5">
                <span className="text-xs font-medium text-warm-gray-500">
                  {msg.role === "user" ? "You" : "AI Assistant"}
                </span>
              </div>
              <p className="text-sm text-warm-gray-800 whitespace-pre-wrap leading-relaxed">
                {msg.content}
              </p>
              {msg.role === "assistant" && (
                <div className="flex items-center gap-1 mt-2 pt-2 border-t border-warm-gray-200/50">
                  <button
                    onClick={() => handleInsert(msg.content)}
                    className="flex items-center gap-1 px-2 py-1 text-xs text-warm-gray-500 hover:text-accent hover:bg-accent/10 rounded-md transition-colors"
                    title="Insert at cursor"
                  >
                    <ArrowDownToLine className="w-3 h-3" />
                    Insert
                  </button>
                  <button
                    onClick={() => handleReplace(msg.content)}
                    className="flex items-center gap-1 px-2 py-1 text-xs text-warm-gray-500 hover:text-accent hover:bg-accent/10 rounded-md transition-colors"
                    title="Replace entire document"
                  >
                    <Replace className="w-3 h-3" />
                    Replace
                  </button>
                  <button
                    onClick={() => handleCopy(msg.content, msg._id)}
                    className="flex items-center gap-1 px-2 py-1 text-xs text-warm-gray-500 hover:text-accent hover:bg-accent/10 rounded-md transition-colors"
                    title="Copy to clipboard"
                  >
                    {copiedId === msg._id ? (
                      <Check className="w-3 h-3" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                    {copiedId === msg._id ? "Copied" : "Copy"}
                  </button>
                </div>
              )}
            </div>
          ))
        )}

        {loading && (
          <div className="rounded-xl p-3 bg-warm-gray-50 mr-2">
            <div className="flex items-center gap-1.5 mb-1.5">
              <span className="text-xs font-medium text-warm-gray-500">
                AI Assistant
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 bg-accent/40 rounded-full animate-bounce" />
              <div
                className="w-2 h-2 bg-accent/40 rounded-full animate-bounce"
                style={{ animationDelay: "0.15s" }}
              />
              <div
                className="w-2 h-2 bg-accent/40 rounded-full animate-bounce"
                style={{ animationDelay: "0.3s" }}
              />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <form
        onSubmit={handleSubmit}
        className="p-3 border-t border-warm-gray-100"
      >
        <div className="flex gap-2">
          <textarea
            ref={textareaRef}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask AI to write or edit..."
            rows={2}
            className="flex-1 px-3 py-2 text-sm rounded-xl border border-warm-gray-200 bg-cream focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent placeholder-warm-gray-400 resize-none"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !prompt.trim()}
            className="p-2.5 bg-accent text-white rounded-xl hover:bg-accent-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed self-end"
            title="Send"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
}
