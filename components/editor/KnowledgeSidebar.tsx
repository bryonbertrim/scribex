"use client";

import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { useState } from "react";
import {
  BookOpen,
  Plus,
  Trash2,
  ChevronDown,
  ChevronRight,
  X,
} from "lucide-react";

interface KnowledgeSidebarProps {
  documentId: Id<"documents">;
}

export default function KnowledgeSidebar({
  documentId,
}: KnowledgeSidebarProps) {
  const entries = useQuery(api.knowledge.listByDocument, { documentId });
  const addEntry = useMutation(api.knowledge.add);
  const removeEntry = useMutation(api.knowledge.remove);

  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());
  const [submitting, setSubmitting] = useState(false);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    setSubmitting(true);
    try {
      await addEntry({ documentId, title: title.trim(), content: content.trim() });
      setTitle("");
      setContent("");
      setShowForm(false);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: Id<"knowledgeEntries">) => {
    await removeEntry({ id });
  };

  return (
    <div className="w-72 bg-warm-white border-r border-warm-gray-100 flex flex-col min-h-0 shrink-0">
      <div className="px-4 py-3 border-b border-warm-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-accent" />
          <h3 className="font-[family-name:var(--font-display)] font-semibold text-warm-gray-900 text-sm">
            Knowledge
          </h3>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="p-1.5 text-warm-gray-400 hover:text-accent rounded-lg hover:bg-accent/10 transition-colors"
          title="Add knowledge"
        >
          {showForm ? (
            <X className="w-4 h-4" />
          ) : (
            <Plus className="w-4 h-4" />
          )}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleAdd}
          className="p-4 border-b border-warm-gray-100 space-y-3"
        >
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title"
            className="w-full px-3 py-2 text-sm rounded-lg border border-warm-gray-200 bg-cream focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent placeholder-warm-gray-400"
            required
          />
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Paste or type your reference text..."
            rows={5}
            className="w-full px-3 py-2 text-sm rounded-lg border border-warm-gray-200 bg-cream focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent placeholder-warm-gray-400 resize-none"
            required
          />
          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2 bg-accent text-white text-sm rounded-lg hover:bg-accent-dark transition-colors disabled:opacity-50"
          >
            {submitting ? "Adding..." : "Add Knowledge"}
          </button>
        </form>
      )}

      <div className="flex-1 overflow-y-auto">
        {entries === undefined ? (
          <div className="p-4 space-y-3">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="p-3 rounded-lg bg-warm-gray-50 animate-pulse"
              >
                <div className="h-4 bg-warm-gray-100 rounded w-3/4 mb-2" />
                <div className="h-3 bg-warm-gray-100 rounded w-full" />
              </div>
            ))}
          </div>
        ) : entries.length === 0 ? (
          <div className="p-6 text-center">
            <BookOpen className="w-8 h-8 text-warm-gray-300 mx-auto mb-3" />
            <p className="text-warm-gray-400 text-sm">
              No knowledge added yet.
            </p>
            <p className="text-warm-gray-400 text-xs mt-1">
              Add reference materials for your AI assistant.
            </p>
          </div>
        ) : (
          <div className="p-2 space-y-1">
            {entries.map((entry) => {
              const isExpanded = expandedIds.has(entry._id);
              return (
                <div
                  key={entry._id}
                  className="rounded-lg border border-warm-gray-100 bg-cream overflow-hidden"
                >
                  <button
                    onClick={() => toggleExpand(entry._id)}
                    className="w-full px-3 py-2.5 flex items-center gap-2 text-left hover:bg-warm-gray-50 transition-colors"
                  >
                    {isExpanded ? (
                      <ChevronDown className="w-3.5 h-3.5 text-warm-gray-400 shrink-0" />
                    ) : (
                      <ChevronRight className="w-3.5 h-3.5 text-warm-gray-400 shrink-0" />
                    )}
                    <span className="text-sm font-medium text-warm-gray-800 truncate flex-1">
                      {entry.title}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(entry._id);
                      }}
                      className="p-1 text-warm-gray-300 hover:text-red-500 rounded transition-colors shrink-0"
                      title="Remove"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </button>
                  {isExpanded && (
                    <div className="px-3 pb-3 pt-0">
                      <p className="text-xs text-warm-gray-600 whitespace-pre-wrap leading-relaxed max-h-48 overflow-y-auto">
                        {entry.content}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
