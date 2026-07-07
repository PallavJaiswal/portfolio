import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";

const PROJECTS = [
  {
    name: "ReportGen",
    description:
      "AI business report generator — turns raw Sales/Orders/Inventory/Returns exports into an executive-ready report. Statistical anomaly detection with root-cause drill-down, and an AI executive summary built on currency- and channel-aware analytics that never blend mismatched scopes.",
    tags: ["Next.js", "TypeScript", "Recharts", "Claude", "Groq"],
    demo: "https://reportgen-sooty.vercel.app/",
    code: "https://github.com/PallavJaiswal/reportgen",
  },
  {
    name: "Marketplace Pulse",
    description:
      "Automates the full sales-intelligence workflow in one pipeline: cleans raw sales data, flags anomalies with rolling z-scores, ranks SKUs period-over-period, forecasts revenue, and writes an AI executive summary — not just a chart dashboard.",
    tags: ["Next.js", "TypeScript", "Recharts", "Claude", "Groq"],
    demo: "https://marketplace-pulse-theta.vercel.app/",
    code: "https://github.com/PallavJaiswal/marketplace-pulse",
  },
  {
    name: "Catalog Quality Auditor",
    description:
      "Scans e-commerce product catalogs (CSV/TSV/Excel) for missing fields, duplicate listings, and weak SEO. Scores every listing, then generates AI-rewritten titles and bullet points with a prioritized fix list.",
    tags: ["Next.js", "TypeScript", "Claude", "Groq"],
    demo: "https://catalog-quality-auditor.vercel.app/",
    code: "https://github.com/PallavJaiswal/catalog-quality-auditor",
  },
];

export default function Home() {
  return (
    <div className="mx-auto flex min-h-screen max-w-4xl flex-col px-6 py-20">
      <header className="mb-16">
        <p className="text-xs font-medium uppercase tracking-widest text-brand">
          Business Analyst · AI Automation
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          Pallav Jaiswal
        </h1>
        <p className="mt-5 max-w-2xl text-balance text-muted-foreground">
          I build AI-powered analytical tools for e-commerce sellers — turning raw
          exports into executive-ready reports, sales intelligence, and catalog
          quality audits, with real statistical rigor behind every insight, not
          just a chatbot wrapper.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4 text-sm">
          <Link
            href="https://github.com/PallavJaiswal"
            className="flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
          >
            <GithubIcon className="h-4 w-4" />
            GitHub
          </Link>
          <Link
            href="mailto:pallavjaiswal007@gmail.com"
            className="flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
          >
            <Mail className="h-4 w-4" />
            Email
          </Link>
          <Link
            href="https://www.linkedin.com/in/pallavjaiswal/"
            className="flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
          >
            <LinkedinIcon className="h-4 w-4" />
            LinkedIn
          </Link>
        </div>
      </header>

      <main className="flex-1 space-y-5">
        {PROJECTS.map((project) => (
          <div
            key={project.name}
            className="rounded-2xl border border-border bg-card p-6 sm:p-8"
          >
            <h2 className="text-lg font-semibold tracking-tight">{project.name}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {project.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href={project.demo}
                className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-3.5 py-1.5 text-sm font-medium text-brand-foreground transition-opacity hover:opacity-90"
              >
                Live demo
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href={project.code}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3.5 py-1.5 text-sm font-medium transition-colors hover:bg-white/5"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                Code
              </Link>
            </div>
          </div>
        ))}
      </main>

      <footer className="mt-16 border-t border-border pt-6 text-xs text-muted-foreground">
        Built with Next.js, TypeScript, and Tailwind CSS — deployed on Vercel.
      </footer>
    </div>
  );
}
