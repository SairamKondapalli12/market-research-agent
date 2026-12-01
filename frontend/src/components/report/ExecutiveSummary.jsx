import { Quote } from "lucide-react";

export default function ExecutiveSummary({ text }) {
  return (
    <section className="card relative overflow-hidden">
      <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary-50 blur-2xl dark:bg-primary-950/50" />
      <header className="card-section-title relative">
        <Quote className="h-4 w-4 text-primary-600" />
        <span>Executive Summary</span>
      </header>
      <p className="relative whitespace-pre-line text-sm leading-7 text-onyx-700 dark:text-onyx-300">
        {text || "No summary available."}
      </p>
    </section>
  );
}