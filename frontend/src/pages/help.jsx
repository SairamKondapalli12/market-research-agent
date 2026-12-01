import { BookOpen, Code2, Command, Keyboard, Mail } from "lucide-react";
import LandingNavbar from "@/components/landing/LandingNavbar";
import LandingFooter from "@/components/landing/LandingFooter";
import FAQAccordion from "@/components/landing/FAQAccordion";

const SHORTCUTS = [
  { keys: ["⌘", "K"], desc: "Open command palette" },
  { keys: ["Esc"], desc: "Close any dialog" },
  { keys: ["↑", "↓"], desc: "Navigate command palette" },
  { keys: ["↵"], desc: "Select item" },
];

const RESOURCES = [
  { icon: BookOpen, title: "Documentation", desc: "Guides and tutorials" },
  { icon: Code2, title: "API Reference", desc: "For developers" },
  { icon: Mail, title: "Contact Support", desc: "support@example.com" },
];

export default function HelpPage() {
  return (
    <>
      <LandingNavbar />
      <main className="bg-onyx-50 pt-32 pb-24 dark:bg-onyx-950">
        <div className="page-shell max-w-3xl">
          <p className="section-eyebrow">Help Center</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-onyx-950 sm:text-5xl dark:text-white">
            Support & shortcuts.
          </h1>
          <p className="mt-4 text-lg text-onyx-600 dark:text-onyx-400">
            Everything you need to get the most out of AI Market Research.
          </p>

          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {RESOURCES.map((c) => (
              <div key={c.title} className="card">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-600 dark:bg-primary-950/50 dark:text-primary-400">
                  <c.icon className="h-4 w-4" />
                </div>
                <p className="text-sm font-semibold text-onyx-900 dark:text-white">
                  {c.title}
                </p>
                <p className="mt-1 text-xs text-onyx-500 dark:text-onyx-400">
                  {c.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 card">
            <h2 className="card-section-title">
              <Keyboard className="h-4 w-4 text-primary-600" />
              <span>Keyboard Shortcuts</span>
            </h2>
            <ul className="divide-y divide-onyx-100 dark:divide-onyx-800/60">
              {SHORTCUTS.map((s) => (
                <li
                  key={s.desc}
                  className="flex items-center justify-between py-3"
                >
                  <span className="text-sm text-onyx-700 dark:text-onyx-300">
                    {s.desc}
                  </span>
                  <span className="flex gap-1">
                    {s.keys.map((k) => (
                      <kbd
                        key={k}
                        className="rounded border border-onyx-200 bg-onyx-50 px-2 py-1 text-[10px] font-semibold text-onyx-600 dark:border-onyx-700 dark:bg-onyx-900 dark:text-onyx-300"
                      >
                        {k}
                      </kbd>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-24">
          <FAQAccordion />
        </div>
      </main>
      <LandingFooter />
    </>
  );
}