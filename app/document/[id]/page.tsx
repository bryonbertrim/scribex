"use client";

import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { useParams, useRouter } from "next/navigation";
import { useState, useCallback } from "react";
import DocumentHeader from "@/components/editor/DocumentHeader";
import DocumentEditor from "@/components/editor/DocumentEditor";
import KnowledgeSidebar from "@/components/editor/KnowledgeSidebar";
import AIChatSidebar from "@/components/editor/AIChatSidebar";
import type { Editor } from "@tiptap/react";

export default function DocumentPage() {
  const params = useParams();
  const router = useRouter();
  const documentId = params.id as Id<"documents">;

  const document = useQuery(api.documents.get, { id: documentId });
  const updateDoc = useMutation(api.documents.update);
  const [editor, setEditor] = useState<Editor | null>(null);

  const handleContentChange = useCallback(
    (content: string) => {
      updateDoc({ id: documentId, content });
    },
    [documentId, updateDoc]
  );

  const handleTitleChange = useCallback(
    (title: string) => {
      updateDoc({ id: documentId, title });
    },
    [documentId, updateDoc]
  );

  const handleEditorReady = useCallback((editorInstance: Editor) => {
    setEditor(editorInstance);
  }, []);

  if (document === undefined) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="text-warm-gray-400 text-lg">Loading document...</div>
      </div>
    );
  }

  if (document === null) {
    return (
      <div className="min-h-screen bg-cream flex flex-col items-center justify-center gap-4">
        <div className="text-warm-gray-600 text-lg">Document not found</div>
        <button
          onClick={() => router.push("/dashboard")}
          className="px-4 py-2 bg-accent text-white rounded-xl hover:bg-accent-dark transition-colors"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-cream">
      <DocumentHeader
        title={document.title}
        lastSavedAt={document.lastSavedAt}
        onTitleChange={handleTitleChange}
      />

      <div className="flex-1 flex min-h-0">
        <KnowledgeSidebar documentId={documentId} />

        <div className="flex-1 flex flex-col min-h-0 border-x border-warm-gray-100">
          <DocumentEditor
            initialContent={document.content}
            onContentChange={handleContentChange}
            onEditorReady={handleEditorReady}
          />
        </div>

        <AIChatSidebar documentId={documentId} editor={editor} />
      </div>
    </div>
  );
}
