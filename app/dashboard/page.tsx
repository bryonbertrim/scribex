"use client";

import { useQuery } from "convex/react";
import { useAuthActions } from "@convex-dev/auth/react";
import { api } from "@/convex/_generated/api";
import { useRouter } from "next/navigation";
import { FileText, LogOut } from "lucide-react";
import DocumentCard from "@/components/dashboard/DocumentCard";
import CreateDocumentButton from "@/components/dashboard/CreateDocumentButton";
import Link from "next/link";

export default function DashboardPage() {
  const documents = useQuery(api.documents.listByUser);
  const { signOut } = useAuthActions();
  const router = useRouter();

  const handleSignOut = async () => {
    await signOut();
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-cream">
      <header className="border-b border-warm-gray-100 bg-warm-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2">
            <FileText className="w-7 h-7 text-accent" />
            <span className="font-[family-name:var(--font-display)] text-xl font-bold text-warm-gray-900">
              ScribeX
            </span>
          </Link>
          <button
            onClick={handleSignOut}
            className="flex items-center gap-2 px-4 py-2 text-warm-gray-500 hover:text-warm-gray-700 rounded-xl hover:bg-warm-gray-50 transition-colors text-sm"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">
        <div className="mb-8">
          <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-warm-gray-900 mb-2">
            Your Documents
          </h1>
          <p className="text-warm-gray-500">
            Create a new document or continue working on an existing one.
          </p>
        </div>

        {documents === undefined ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-warm-white rounded-2xl shadow-sm border border-warm-gray-100 p-6 animate-pulse"
              >
                <div className="w-10 h-10 rounded-xl bg-warm-gray-100 mb-4" />
                <div className="h-5 bg-warm-gray-100 rounded-lg w-3/4 mb-3" />
                <div className="h-4 bg-warm-gray-50 rounded-lg w-1/3" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <CreateDocumentButton />
            {documents.map((doc) => (
              <DocumentCard
                key={doc._id}
                id={doc._id}
                title={doc.title}
                lastSavedAt={doc.lastSavedAt}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
