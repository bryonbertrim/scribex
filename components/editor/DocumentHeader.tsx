"use client";

import { ArrowLeft, Clock } from "lucide-react";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";

interface DocumentHeaderProps {
  title: string;
  lastSavedAt: number;
  onTitleChange: (title: string) => void;
}

export default function DocumentHeader({
  title,
  lastSavedAt,
  onTitleChange,
}: DocumentHeaderProps) {
  const [editingTitle, setEditingTitle] = useState(title);
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setEditingTitle(title);
  }, [title]);

  const handleTitleChange = (value: string) => {
    setEditingTitle(value);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      onTitleChange(value);
    }, 500);
  };

  const formatSaveTime = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffSecs = Math.floor(diffMs / 1000);
    const diffMins = Math.floor(diffMs / 60000);

    if (diffSecs < 10) return "Saved just now";
    if (diffSecs < 60) return `Saved ${diffSecs}s ago`;
    if (diffMins < 60) return `Saved ${diffMins}m ago`;
    return `Saved at ${date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
  };

  const [saveText, setSaveText] = useState(formatSaveTime(lastSavedAt));

  useEffect(() => {
    setSaveText(formatSaveTime(lastSavedAt));
    const interval = setInterval(() => {
      setSaveText(formatSaveTime(lastSavedAt));
    }, 10000);
    return () => clearInterval(interval);
  }, [lastSavedAt]);

  return (
    <div className="flex items-center gap-4 px-6 py-3 border-b border-warm-gray-100 bg-warm-white">
      <Link
        href="/dashboard"
        className="p-2 text-warm-gray-400 hover:text-warm-gray-700 rounded-lg hover:bg-warm-gray-50 transition-colors"
        title="Back to Dashboard"
      >
        <ArrowLeft className="w-5 h-5" />
      </Link>

      <input
        ref={inputRef}
        type="text"
        value={editingTitle}
        onChange={(e) => handleTitleChange(e.target.value)}
        className="flex-1 text-lg font-[family-name:var(--font-display)] font-semibold text-warm-gray-900 bg-transparent border-none outline-none focus:ring-0 placeholder-warm-gray-300"
        placeholder="Untitled Document"
      />

      <div className="flex items-center gap-1.5 text-warm-gray-400 text-sm shrink-0">
        <Clock className="w-3.5 h-3.5" />
        <span>{saveText}</span>
      </div>
    </div>
  );
}
