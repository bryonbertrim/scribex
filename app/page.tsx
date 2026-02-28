import Navbar from "@/components/landing/Navbar";
import Hero, { Features } from "@/components/landing/Hero";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <Hero />
      <Features />
      <footer className="py-12 px-6 text-center border-t border-warm-gray-100">
        <p className="text-warm-gray-400 text-sm">
          &copy; {new Date().getFullYear()} ScribeX. Built for writers who think deeply.
        </p>
      </footer>
    </div>
  );
}
