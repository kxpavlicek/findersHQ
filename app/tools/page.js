"use client";
import { useMemo, useState } from "react";

const SUGGESTIONS = [
  "Best AI writing tool",
  "Best AI tool for research",
  "Best tool for video editing",
  "Best email marketing tool for creators",
  "Best website builder for landing pages",
  "Best CRM for small business",
  "Best scheduling tool for teams",
  "Best AI meeting notes tool",
  "Best design tool for non-designers",
  "Best tool for newsletters",
];

const TOOL_KB = [
  {
    keywords: ["ai writing", "writing", "copy", "content"],
    results: [
      {
        name: "Claude",
        why: "Best for long-form writing, clear tone, and thoughtful drafts. Great for creators and teams.",
        tag: "AI Writing",
        url: "https://www.anthropic.com/claude",
      },
      {
        name: "ChatGPT",
        why: "Most versatile all-purpose assistant. Great for ideation, rewriting, and quick drafts.",
        tag: "AI Writing",
        url: "https://chat.openai.com/",
      },
      {
        name: "Jasper",
        why: "Strong templates and workflows for marketing teams. Good if you want more structure than a chat.",
        tag: "AI Writing",
        url: "https://www.jasper.ai/",
      },
    ],
  },
  {
    keywords: ["research", "search", "answer", "citations"],
    results: [
      {
        name: "Perplexity",
        why: "Fast research with sources, great for scanning a topic and getting citations quickly.",
        tag: "Research",
        url: "https://www.perplexity.ai/",
      },
      {
        name: "Claude",
        why: "Strong at synthesis, strategy, and turning messy notes into a clean narrative.",
        tag: "Research",
        url: "https://www.anthropic.com/claude",
      },
      {
        name: "ChatGPT",
        why: "Great for brainstorming and structured breakdowns once you already have context.",
        tag: "Research",
        url: "https://chat.openai.com/",
      },
    ],
  },
  {
    keywords: ["video", "editing", "edit", "reels", "tiktok"],
    results: [
      {
        name: "CapCut",
        why: "The default for TikTok-style edits. Fast, easy, tons of templates.",
        tag: "Video",
        url: "https://www.capcut.com/",
      },
      {
        name: "Descript",
        why: "Edit video by editing text. Great for podcasts, talking-head, and repurposing content.",
        tag: "Video",
        url: "https://www.descript.com/",
      },
      {
        name: "Adobe Premiere Pro",
        why: "Best if you’re going pro. Takes longer to learn, but total control.",
        tag: "Video",
        url: "https://www.adobe.com/products/premiere.html",
      },
    ],
  },
  {
    keywords: ["email marketing", "newsletter", "email", "creator"],
    results: [
      {
        name: "Beehiiv",
        why: "Creator-first newsletters, strong growth tools, and modern templates.",
        tag: "Newsletter",
        url: "https://www.beehiiv.com/",
      },
      {
        name: "ConvertKit",
        why: "Best for creators selling products/courses. Automations are simple and powerful.",
        tag: "Email",
        url: "https://convertkit.com/",
      },
      {
        name: "Mailchimp",
        why: "Ubiquitous and flexible. Solid if you’re integrating with lots of tools.",
        tag: "Email",
        url: "https://mailchimp.com/",
      },
    ],
  },
  {
    keywords: ["website builder", "landing page", "site", "web"],
    results: [
      {
        name: "Framer",
        why: "Beautiful landing pages fast. Great templates, modern look, easy publishing.",
        tag: "Web",
        url: "https://www.framer.com/",
      },
      {
        name: "Webflow",
        why: "More power and customization if you’re willing to learn it.",
        tag: "Web",
        url: "https://webflow.com/",
      },
      {
        name: "Carrd",
        why: "Cheapest and fastest for a clean one-page site.",
        tag: "Web",
        url: "https://carrd.co/",
      },
    ],
  },
  {
    keywords: ["meeting notes", "notes", "transcribe", "calls"],
    results: [
      {
        name: "Otter",
        why: "Reliable transcription + summaries. Great if you want something simple.",
        tag: "Meetings",
        url: "https://otter.ai/",
      },
      {
        name: "Fireflies",
        why: "Meeting recording + searchable notes across calls. Strong for sales and teams.",
        tag: "Meetings",
        url: "https://fireflies.ai/",
      },
      {
        name: "Fathom",
        why: "Great for Zoom notes + easy highlights. Super lightweight.",
        tag: "Meetings",
        url: "https://fathom.video/",
      },
    ],
  },
];

function fallbackResults(query) {
  const q = query.trim();
  const google = `https://www.google.com/search?q=${encodeURIComponent(q + " best tool")}`;
  return [
    {
      name: "Top tools (quick shortlist)",
      why: "We don’t have a perfect match yet, but this search will pull the best options fast. We’ll expand coverage as we add more tools.",
      tag: "Search",
      url: google,
    },
    {
      name: "Best alternatives + comparisons",
      why: "If you’re comparing a few tools, add ‘vs’ in the search for side-by-side breakdowns.",
      tag: "Search",
      url: `https://www.google.com/search?q=${encodeURIComponent(q + " vs")}`,
    },
  ];
}

function findToolRecommendations(query) {
  const q = query.toLowerCase();

  let best = null;
  let bestScore = 0;

  for (const entry of TOOL_KB) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (q.includes(kw)) score += kw.split(" ").length * 3;
      for (const w of kw.split(" ")) {
        if (w.length > 3 && q.includes(w)) score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  if (best && bestScore >= 2) return best.results;
  return fallbackResults(query);
}

const Pill = ({ children, onClick }) => (
  <button
    onClick={onClick}
    style={{
      border: "1px solid #E4E4E7",
      background: "white",
      padding: "8px 12px",
      borderRadius: 999,
      fontSize: 12,
      cursor: "pointer",
      color: "#111827",
    }}
  >
    {children}
  </button>
);

const Card = ({ tool }) => (
  <a
    href={tool.url}
    target="_blank"
    rel="noreferrer"
    style={{
      display: "block",
      textDecoration: "none",
      border: "1px solid #E4E4E7",
      borderRadius: 16,
      padding: 16,
      background: "white",
      transition: "transform 120ms ease",
    }}
  >
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
      <div style={{ fontWeight: 700, color: "#111827", fontSize: 16 }}>{tool.name}</div>
      <div
        style={{
          fontSize: 12,
          padding: "6px 10px",
          borderRadius: 999,
          background: "#F4F4F5",
          color: "#111827",
          whiteSpace: "nowrap",
        }}
      >
        {tool.tag}
      </div>
    </div>
    <div style={{ marginTop: 10, color: "#4B5563", fontSize: 14, lineHeight: 1.4 }}>{tool.why}</div>

    <div style={{ marginTop: 12, fontSize: 13, color: "#111827", fontWeight: 600 }}>
      View tool →
    </div>
  </a>
);

export default function ToolsPage() {
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");

  const results = useMemo(() => {
    if (!submittedQuery) return [];
    return findToolRecommendations(submittedQuery);
  }, [submittedQuery]);

  const title = submittedQuery ? `Best tools for: ${submittedQuery}` : "Find the best AI & SaaS tools";
  const subtitle = submittedQuery
    ? "Curated picks with a quick reason why."
    : "Tell us what you need. We’ll give you the best tools to try.";

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#FAFAFA",
        fontFamily:
          'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji","Segoe UI Emoji"',
        color: "#111827",
      }}
    >
      <div style={{ maxWidth: 980, margin: "0 auto", padding: "56px 20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
          <a href="/" style={{ color: "#111827", textDecoration: "none", fontWeight: 700 }}>
            FindersHQ
          </a>
          <a
            href="/"
            style={{
              color: "#111827",
              textDecoration: "none",
              border: "1px solid #E4E4E7",
              padding: "8px 12px",
              borderRadius: 999,
              fontSize: 13,
              background: "white",
            }}
          >
            Products →
          </a>
        </div>

        <h1 style={{ marginTop: 36, fontSize: 44, lineHeight: 1.05, letterSpacing: "-0.02em" }}>{title}</h1>
        <p style={{ marginTop: 12, color: "#6B7280", fontSize: 16 }}>{subtitle}</p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!query.trim()) return;
            setSubmittedQuery(query.trim());
          }}
          style={{
            marginTop: 26,
            display: "flex",
            gap: 10,
            alignItems: "center",
            background: "white",
            border: "1px solid #E4E4E7",
            borderRadius: 16,
            padding: 10,
          }}
        >
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="What tool are you looking for?"
            style={{
              flex: 1,
              border: "none",
              outline: "none",
              fontSize: 16,
              padding: "10px 12px",
              background: "transparent",
            }}
          />
          <button
            type="submit"
            style={{
              border: "none",
              background: "#111827",
              color: "white",
              padding: "12px 16px",
              borderRadius: 12,
              cursor: "pointer",
              fontWeight: 700,
              fontSize: 14,
            }}
          >
            Search
          </button>
        </form>

        <div style={{ marginTop: 14, display: "flex", flexWrap: "wrap", gap: 10 }}>
          {SUGGESTIONS.map((s) => (
            <Pill
              key={s}
              onClick={() => {
                setQuery(s);
                setSubmittedQuery(s);
              }}
            >
              {s}
            </Pill>
          ))}
        </div>

        {submittedQuery && (
          <div style={{ marginTop: 28, display: "grid", gridTemplateColumns: "repeat(1, 1fr)", gap: 14 }}>
            {results.map((tool) => (
              <Card key={tool.name} tool={tool} />
            ))}
          </div>
        )}

        <div style={{ marginTop: 50, color: "#9CA3AF", fontSize: 12 }}>
          Some links may become affiliate links later. We only recommend tools we’d actually try.
        </div>
      </div>
    </main>
  );
}
