"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import { ArrowUpRight, Mail, Moon, Sun } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";

const PROJECTS = [
  {
    name: "Listing Studio AI",
    description:
      "Turns a raw product photo into a marketplace-ready listing image entirely in the browser: client-side background removal, true-white compositing to Amazon spec, tonal/detail adjustments, and smart-canvas framing. Optional AI touch-ups go further: mask-constrained inpainting for spot-fixes (a scratch, a wrinkle, a hanger left in frame) that edit only the marked region, with a hard pixel-identical guarantee everywhere else.",
    tags: ["Next.js", "TypeScript", "Canvas API", "WASM", "Replicate"],
    demo: "https://listing-studio-ai-teal.vercel.app/",
    code: "https://github.com/PallavJaiswal/listing-studio-ai",
  },
  {
    name: "ReportGen",
    description:
      "AI business report generator that turns raw Sales/Orders/Inventory/Returns exports into an executive-ready report. Statistical anomaly detection with root-cause drill-down, and an AI executive summary built on currency- and channel-aware analytics that never blend mismatched scopes.",
    tags: ["Next.js", "TypeScript", "Recharts", "Claude", "Groq"],
    demo: "https://reportgen-sooty.vercel.app/",
    code: "https://github.com/PallavJaiswal/reportgen",
  },
  {
    name: "Marketplace Pulse",
    description:
      "Automates the full sales-intelligence workflow in one pipeline: cleans raw sales data, flags anomalies with rolling z-scores, ranks SKUs period-over-period, forecasts revenue, and writes an AI executive summary, not just a chart dashboard.",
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

const STATS = [
  { value: "5+", label: "Years in e-commerce ops" },
  { value: "4", label: "Live tools shipped" },
  { value: "Amazon · Walmart · Shopify · eBay", label: "Marketplace focus" },
];

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  // Deliberate one-time client-mount flag to avoid a hydration mismatch:
  // `resolvedTheme` is unknown on the server, so the icon can't render
  // correctly until after mount. There's no non-effect way to detect this.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  React.useEffect(() => setMounted(true), []);

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="Toggle theme"
      className="fixed right-6 top-6 z-20 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-background/80 text-muted-foreground backdrop-blur transition-colors hover:text-foreground"
    >
      {mounted && (resolvedTheme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />)}
    </button>
  );
}

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-48 left-1/2 -z-10 h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-brand/20 blur-[120px]"
      />

      <ThemeToggle />

      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-12 sm:py-16">
        <motion.header
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-14"
        >
          <p className="text-xs font-medium uppercase tracking-widest text-brand">
            Business Analyst · AI Automation Builder
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Pallav Jaiswal
          </h1>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-start">
            <div>
              <p className="max-w-xl text-balance leading-relaxed text-muted-foreground">
                5+ years as a Business Analyst in e-commerce operations: sales reporting,
                catalog management, marketplace operations, and inventory/returns analysis
                across Amazon, Walmart, Shopify, and eBay. Now I build the AI-powered tools
                those teams actually need: real statistical rigor and real pixel-level
                control behind every result, not just a chatbot wrapper.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4 text-sm">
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
            </div>

            <div className="flex flex-col gap-3">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-border bg-card px-4 py-3.5"
                >
                  <p className="text-lg font-semibold tracking-tight">{stat.value}</p>
                  <p className="mt-0.5 text-xs leading-tight text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.header>

        <main className="flex-1">
          <div className="grid gap-5 sm:grid-cols-2">
            {PROJECTS.map((project, i) => (
              <motion.div
                key={project.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: "easeOut" }}
                className="group flex flex-col rounded-2xl border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:border-brand/50 hover:shadow-xl hover:shadow-brand/5"
              >
                <h2 className="text-lg font-semibold tracking-tight transition-colors group-hover:text-brand">
                  {project.name}
                </h2>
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
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3.5 py-1.5 text-sm font-medium transition-colors hover:bg-foreground/5"
                  >
                    <GithubIcon className="h-3.5 w-3.5" />
                    Code
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </main>

        <motion.footer
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between"
        >
          <span>Built with Next.js, TypeScript, and Tailwind CSS. Deployed on Vercel.</span>
          <Link
            href="mailto:pallavjaiswal007@gmail.com"
            className="inline-flex items-center gap-1 font-medium text-foreground transition-opacity hover:opacity-80"
          >
            Let&apos;s talk <ArrowUpRight className="h-3 w-3" />
          </Link>
        </motion.footer>
      </div>
    </div>
  );
}
