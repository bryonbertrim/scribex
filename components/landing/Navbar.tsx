"use client";

import Link from "next/link";
import { FileText } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="w-full border-b border-warm-gray-100 bg-warm-white/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <FileText className="w-7 h-7 text-accent" />
          <span className="font-[family-name:var(--font-display)] text-xl font-bold text-warm-gray-900">
            ScribeX
          </span>
        </Link>
        <Link
          href="/auth"
          className="px-5 py-2.5 bg-accent text-white rounded-xl text-sm font-medium hover:bg-accent-dark transition-colors shadow-sm"
        >
          Get Started
        </Link>
      </div>
    </nav>
  );
}
