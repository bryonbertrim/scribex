"use client";

import { Plus } from "lucide-react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function CreateDocumentButton() {
  const createDoc = useMutation(api.documents.create);
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    setLoading(true);
    try {
      const docId = await createDoc({});
      router.push(`/document/${docId}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleCreate}
      disabled={loading}
      className="group bg-warm-white rounded-2xl shadow-sm border-2 border-dashed border-warm-gray-200 p-6 hover:shadow-md hover:border-accent/40 transition-all cursor-pointer flex flex-col items-center justify-center min-h-[160px] disabled:opacity-50"
    >
      <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-3 group-hover:bg-accent/20 transition-colors">
        <Plus className="w-6 h-6" />
      </div>
      <span className="font-medium text-warm-gray-600 group-hover:text-warm-gray-900 transition-colors">
        {loading ? "Creating..." : "New Document"}
      </span>
    </button>
  );
}
