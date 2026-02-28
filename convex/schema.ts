import { defineSchema, defineTable } from "convex/server";
import { authTables } from "@convex-dev/auth/server";
import { v } from "convex/values";

export default defineSchema({
  ...authTables,

  documents: defineTable({
    title: v.string(),
    content: v.string(),
    userId: v.id("users"),
    lastSavedAt: v.number(),
  }).index("by_user", ["userId"]),

  knowledgeEntries: defineTable({
    documentId: v.id("documents"),
    title: v.string(),
    content: v.string(),
    userId: v.id("users"),
  }).index("by_document", ["documentId"]),

  aiMessages: defineTable({
    documentId: v.id("documents"),
    role: v.union(v.literal("user"), v.literal("assistant")),
    content: v.string(),
    userId: v.id("users"),
  }).index("by_document", ["documentId"]),
});
