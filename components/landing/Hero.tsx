"use client";

import Link from "next/link";
import { Sparkles, BookOpen, PenLine } from "lucide-react";

export default function Hero() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="font-[family-name:var(--font-display)] text-5xl md:text-6xl font-bold text-warm-gray-900 leading-tight mb-6">
          Write Smarter with
          <br />
          <span className="text-accent">AI-Powered Context</span>
        </h1>
        <p className="text-lg md:text-xl text-warm-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed">
          ScribeX is a clean, minimal document editor that lets you reference
          any knowledge as you write, with an AI assistant that understands your
          context.
        </p>
        <Link
          href="/auth"
          className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-white rounded-2xl text-lg font-medium hover:bg-accent-dark transition-colors shadow-md hover:shadow-lg"
        >
          <PenLine className="w-5 h-5" />
          Start Writing
        </Link>
      </div>
    </section>
  );
}

export function Features() {
  const features = [
    {
      icon: <PenLine className="w-6 h-6" />,
      title: "Rich Text Editing",
      description:
        "A beautiful editor with full formatting controls. Headers, lists, blockquotes, and more — everything you need to craft your documents.",
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "Knowledge Context",
      description:
        "Add reference materials, notes, and research as knowledge entries. Your AI assistant uses them to write more informed, accurate content.",
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "AI Writing Assistant",
      description:
        "Chat with AI that understands your document and references. Ask it to write, edit, expand, or refine any part of your document.",
    },
  ];

  return (
    <section className="py-20 px-6 bg-warm-white">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold text-center text-warm-gray-900 mb-4">
          Everything You Need to Write Better
        </h2>
        <p className="text-warm-gray-500 text-center mb-14 max-w-2xl mx-auto">
          A focused writing environment that brings together your knowledge
          and AI assistance in one place.
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-cream rounded-2xl p-7 shadow-sm border border-warm-gray-100 hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-4">
                {feature.icon}
              </div>
              <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-warm-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-warm-gray-500 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
