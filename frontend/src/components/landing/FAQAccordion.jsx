import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "How is this different from using ChatGPT or Perplexity?",
    a: "Those tools answer a single question. Our system runs a full multi-step research pipeline — competitor discovery, source scraping, event extraction, SWOT building, and structured report composition — all in one continuous workflow with persistent storage.",
  },
  {
    q: "Where does the data come from?",
    a: "Live web search via Tavily and direct page scraping via Playwright. Every claim in the report links back to its source URL.",
  },
  {
    q: "How long does a report take?",
    a: "Typically 2–5 minutes depending on research depth. Deep mode may take longer for thorough coverage.",
  },
  {
    q: "Can I use my own API keys?",
    a: "Yes. Pro and Enterprise users can plug in their own Gemini and Tavily API keys from the Settings page.",
  },
  {
    q: "Do you store my data?",
    a: "Reports and sources are stored in your account for later retrieval. You can delete any report at any time, and deleting your account removes all associated data.",
  },
  {
    q: "Is there an API?",
    a: "A REST API is available for Enterprise customers. Contact us for documentation and access.",
  },
];

export default function FAQAccordion() {
  const [open, setOpen] = useState(0);

  return (
    <section
      id="faq"
      className="border-y border-onyx-200 bg-white py-24 dark:border-onyx-800 dark:bg-onyx-950"
    >
      <div className="page-shell">
        <div className="mx-auto max-w-3xl text-center">
          <p className="section-eyebrow">FAQ</p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-onyx-950 sm:text-4xl dark:text-white">
            Questions, answered.
          </h2>
        </div>

        <div className="mx-auto mt-12 max-w-3xl">
          <div className="divide-y divide-onyx-200 overflow-hidden rounded-2xl border border-onyx-200 bg-white dark:divide-onyx-800 dark:border-onyx-800 dark:bg-onyx-900">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q}>
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-onyx-50 dark:hover:bg-onyx-950/50"
                  >
                    <span className="text-sm font-semibold text-onyx-900 dark:text-white">
                      {f.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-onyx-400 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="animate-slide-down px-6 pb-5">
                      <p className="text-sm leading-relaxed text-onyx-600 dark:text-onyx-400">
                        {f.a}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}