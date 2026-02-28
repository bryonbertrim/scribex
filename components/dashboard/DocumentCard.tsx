"use client";

import Link from "next/link";
import { FileText, Trash2, Clock } from "lucide-react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";

interface DocumentCardProps {
  id: Id<"documents">;
  title: string;
  lastSavedAt: number;
}

export default function DocumentCard({
  id,
  title,
  lastSavedAt,
}: DocumentCardProps) {
  const removeDoc = useMutation(api.documents.remove);

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  const handleDelete = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (window.confirm("Are you sure you want to delete this document?")) {
      await removeDoc({ id });
    }
  };

  return (
    <Link href={`/document/${id}`}>
      <div className="group bg-warm-white rounded-2xl shadow-sm border border-warm-gray-100 p-6 hover:shadow-md transition-all hover:border-warm-gray-200 cursor-pointer">
        <div className="flex items-start justify-between mb-4">
          <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
            <FileText className="w-5 h-5" />
          </div>
          <button
            onClick={handleDelete}
            className="opacity-0 group-hover:opacity-100 p-2 text-warm-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition-all"
            title="Delete document"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
        <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-warm-gray-900 mb-2 truncate">
          {title}
        </h3>
        <div className="flex items-center gap-1.5 text-warm-gray-400 text-sm">
          <Clock className="w-3.5 h-3.5" />
          <span>{formatDate(lastSavedAt)}</span>
        </div>
      </div>
    </Link>
  );
}
