"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import { useEffect, useRef, useCallback } from "react";
import EditorToolbar from "./EditorToolbar";
import type { Editor } from "@tiptap/react";

interface DocumentEditorProps {
  initialContent: string;
  onContentChange: (content: string) => void;
  onEditorReady?: (editor: Editor) => void;
}

export default function DocumentEditor({
  initialContent,
  onContentChange,
  onEditorReady,
}: DocumentEditorProps) {
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const contentInitialized = useRef(false);

  const debouncedSave = useCallback(
    (content: string) => {
      if (debounceRef.current !== null) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        onContentChange(content);
      }, 2000);
    },
    [onContentChange]
  );

  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder: "Start writing your document...",
      }),
    ],
    content: "",
    onUpdate: ({ editor }) => {
      const json = JSON.stringify(editor.getJSON());
      debouncedSave(json);
    },
    editorProps: {
      attributes: {
        class: "tiptap focus:outline-none px-8 py-6",
      },
    },
    immediatelyRender: false,
  });

  useEffect(() => {
    if (editor && initialContent && !contentInitialized.current) {
      try {
        const parsed = JSON.parse(initialContent);
        editor.commands.setContent(parsed);
      } catch {
        if (initialContent.trim()) {
          editor.commands.setContent(initialContent);
        }
      }
      contentInitialized.current = true;
    }
  }, [editor, initialContent]);

  useEffect(() => {
    if (editor && onEditorReady) {
      onEditorReady(editor);
    }
  }, [editor, onEditorReady]);

  useEffect(() => {
    return () => {
      if (debounceRef.current !== null) clearTimeout(debounceRef.current);
    };
  }, []);

  return (
    <div className="flex-1 flex flex-col min-h-0">
      <EditorToolbar editor={editor} />
      <div className="flex-1 overflow-y-auto bg-warm-white">
        <div className="max-w-3xl mx-auto">
          <EditorContent editor={editor} />
        </div>
      </div>
    </div>
  );
}
