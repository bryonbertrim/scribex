"use client";

import AuthForm from "@/components/auth/AuthForm";
import Link from "next/link";
import { FileText } from "lucide-react";

export default function AuthPage() {
  return (
    <div className="min-h-screen bg-cream flex flex-col items-center justify-center px-4">
      <Link
        href="/"
        className="flex items-center gap-2 mb-10 hover:opacity-80 transition-opacity"
      >
        <FileText className="w-8 h-8 text-accent" />
        <span className="font-[family-name:var(--font-display)] text-2xl font-bold text-warm-gray-900">
          ScribeX
        </span>
      </Link>
      <AuthForm />
    </div>
  );
}
