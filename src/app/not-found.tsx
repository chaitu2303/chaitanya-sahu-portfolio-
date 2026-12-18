import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <div className="glass-panel-elevated max-w-lg w-full p-8 sm:p-10 text-center">
        <div className="w-14 h-14 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto mb-6">
          <Compass className="w-7 h-7" />
        </div>
        <p className="text-xs font-mono font-bold uppercase tracking-widest text-[var(--accent-primary)] mb-2">
          Error 404
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
          Page Not Found
        </h1>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-8">
          The page you are looking for does not exist or has been moved. Return to the portfolio home to explore projects and experience.
        </p>
        <Link href="/" className="btn-primary inline-flex items-center gap-2 text-xs px-6 py-3">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Portfolio</span>
        </Link>
      </div>
    </main>
  );
}
