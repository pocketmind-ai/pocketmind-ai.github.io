import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, rm, writeFile, copyFile, stat } from "node:fs/promises";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { Marked } from "marked";

const ROOT = path.resolve(import.meta.dirname, "..");
const DOCS = path.join(ROOT, "docs");
const SITE = "https://pocketmind-ai.github.io";
const LINKEDIN = "https://www.linkedin.com/company/135146995/";
const X = "https://x.com/noumanshakeil";
const YOUTUBE = "https://www.youtube.com/@PocketMindHybridAI";
const BLUESKY = "https://bsky.app/profile/noumanshakeel.bsky.social";
const PUBLISHED = "2026-12-13";

const NAV = [
  ["Features", "/features/"],
  ["Security", "/security/"],
  ["Blog", "/blog/"],
  ["About", "/about/"],
];

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeXml(value) {
  return escapeHtml(value);
}

function slugify(value) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/&amp;/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function formatDate(iso) {
  const [year, month, day] = iso.split("-").map(Number);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${day} ${months[month - 1]} ${year}`;
}

function rfc822(iso) {
  return new Date(`${iso}T08:00:00Z`).toUTCString();
}

function stripTags(html) {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

function mdPlain(markdown) {
  return markdown
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`>#]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function parseFrontMatter(raw) {
  if (!raw.startsWith("---\n")) return { data: {}, body: raw };
  const end = raw.indexOf("\n---\n", 4);
  if (end < 0) throw new Error("Unclosed front matter");
  const data = {};
  for (const line of raw.slice(4, end).split("\n")) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const match = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!match) continue;
    let value = match[2].replace(/\s+#.*$/, "").trim();
    if (value.startsWith("[") && value.endsWith("]")) {
      data[match[1]] = value
        .slice(1, -1)
        .split(",")
        .map((part) => part.trim().replace(/^["']|["']$/g, ""))
        .filter(Boolean);
    } else {
      data[match[1]] = value.replace(/^["']|["']$/g, "");
    }
  }
  return { data, body: raw.slice(end + 5).replace(/^\n/, "") };
}

function renderMarkdown(markdown) {
  const used = new Set();
  const toc = [];
  const marked = new Marked();
  marked.use({
    gfm: true,
    renderer: {
      heading(token) {
        const text = this.parser.parseInline(token.tokens);
        const plain = stripTags(text);
        let id = slugify(plain) || "section";
        let unique = id;
        let n = 2;
        while (used.has(unique)) unique = `${id}-${n++}`;
        used.add(unique);
        if (token.depth === 2 || token.depth === 3) toc.push({ depth: token.depth, id: unique, text: plain });
        return `<h${token.depth} id="${unique}">${text}</h${token.depth}>\n`;
      },
    },
  });
  const source = markdown.replace(/^# .+\n+/, "");
  let html = marked.parse(source);
  let table = 0;
  html = html.replace(/<table>/g, () => {
    table += 1;
    return `<div class="table-wrap" tabindex="0" role="region" aria-label="Table ${table}"><table>`;
  });
  html = html.replace(/<\/table>/g, "</table></div>");
  html = html.replace(/<th>/g, '<th scope="col">');
  html = html.replace(
    /<p><strong>Short answer:<\/strong>/g,
    '<p class="short-answer"><strong>Short answer:</strong>',
  );
  return { html, toc };
}

function extractFaq(markdown) {
  const match = markdown.match(/^## FAQ\s*$/m);
  if (!match) return [];
  let rest = markdown.slice(match.index + match[0].length);
  const next = rest.search(/^## (?!#)/m);
  if (next >= 0) rest = rest.slice(0, next);
  return rest
    .split(/^### /m)
    .slice(1)
    .map((part) => {
      const nl = part.indexOf("\n");
      const q = (nl === -1 ? part : part.slice(0, nl)).trim();
      const a = nl === -1 ? "" : part.slice(nl + 1).trim();
      return { q, a: mdPlain(a) };
    })
    .filter((item) => item.q && item.a);
}

function tocHtml(items) {
  if (!items.length) return "";
  let html = `<nav class="toc" aria-labelledby="toc-title"><h2 id="toc-title">Contents</h2><ol>`;
  let i = 0;
  while (i < items.length) {
    const item = items[i];
    if (item.depth === 3) {
      html += `<li><a href="#${item.id}">${escapeHtml(item.text)}</a></li>`;
      i += 1;
      continue;
    }
    const children = [];
    let j = i + 1;
    while (j < items.length && items[j].depth === 3) children.push(items[j++]);
    html += `<li><a href="#${item.id}">${escapeHtml(item.text)}</a>`;
    if (children.length) {
      html += `<ol>${children.map((child) => `<li><a href="#${child.id}">${escapeHtml(child.text)}</a></li>`).join("")}</ol>`;
    }
    html += `</li>`;
    i = j;
  }
  return `${html}</ol></nav>`;
}

function jsonScript(data) {
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;
}

function orgNode() {
  return {
    "@type": "Organization",
    "@id": `${SITE}/#org`,
    name: "PocketMind",
    url: `${SITE}/`,
    logo: {
      "@type": "ImageObject",
      url: `${SITE}/assets/icon-512.png`,
      width: 512,
      height: 512,
    },
    sameAs: [LINKEDIN, X, YOUTUBE, BLUESKY],
    founder: {
      "@type": "Person",
      name: "Muhammad Nouman Shakeel",
      url: `${SITE}/about/`,
    },
  };
}

function appNode() {
  return {
    "@type": "SoftwareApplication",
    "@id": `${SITE}/#app`,
    name: "PocketMind",
    applicationCategory: "SecurityApplication",
    operatingSystem: "Windows",
    description:
      "Early-access hybrid AI SOC assistant for small security teams. A Windows desktop app with local, hybrid, and cloud modes. Hybrid is the default.",
    url: `${SITE}/`,
    publisher: { "@id": `${SITE}/#org` },
  };
}

function crumbs(items) {
  const html = `<nav class="crumbs" aria-label="Breadcrumb"><ol>${items
    .map((item, index) => {
      const last = index === items.length - 1;
      return `<li>${last ? escapeHtml(item.name) : `<a href="${item.path}">${escapeHtml(item.name)}</a>`}</li>`;
    })
    .join("")}</ol></nav>`;
  const data = {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE}${item.path}`,
    })),
  };
  return { html, data };
}

function faqNode(items) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

function cta() {
  return `<div class="actions">
    <a class="button" href="${LINKEDIN}">15-minute demo</a>
    <a class="button button-line" href="${X}">15-minute demo on X</a>
  </div>
  <p class="dm">DM us to try it on <a href="${LINKEDIN}">LinkedIn</a> or <a href="${X}">X</a>.</p>`;
}

function modesTable() {
  return `<div class="table-wrap" tabindex="0" role="region" aria-label="Model modes">
    <table>
      <caption class="vh">Where the model runs</caption>
      <thead>
        <tr><th scope="col">Mode</th><th scope="col">Where the model runs</th></tr>
      </thead>
      <tbody>
        <tr><th scope="row">Local</th><td>On your Windows PC. The local model server is bound to 127.0.0.1.</td></tr>
        <tr><th scope="row">Hybrid</th><td>The default. A local model and a cloud model are both available. Text sent to a cloud model leaves the machine.</td></tr>
        <tr><th scope="row">Cloud</th><td>A cloud model writes the answers. Read that provider’s terms before you send log text.</td></tr>
      </tbody>
    </table>
  </div>`;
}

function closeBand() {
  return `<section class="band band-lime" aria-labelledby="close-heading">
    <div class="wrap close-copy">
      <h2 id="close-heading">Let us do the heavy lifting for you.</h2>
      <p class="answer">Spend your time somewhere valuable.</p>
      ${cta()}
    </div>
  </section>`;
}

function layout({ title, description, path, canonical, ogId, ogAlt, graph, robots = "index, follow", body, articles, cssHref, extraHead = "" }) {
  const nav = NAV.map(([label, href]) => {
    const here = href === "/blog/" ? path.startsWith("/blog") : path === href;
    return `<li><a href="${href}"${here ? ' aria-current="page"' : ""}>${label}</a></li>`;
  }).join("");
  const footerPosts = articles
    .slice(0, 6)
    .map((article) => `<li><a href="${article.path}">${escapeHtml(article.title)}</a></li>`)
    .join("");
  const isPost = /^\/blog\/[^/]+\/$/.test(path);
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <link rel="canonical" href="${canonical}">
  <link rel="alternate" hreflang="en" href="${canonical}">
  <meta name="robots" content="${robots}">
  <meta name="theme-color" content="#ffffff">
  <meta name="color-scheme" content="light">
  <meta property="og:site_name" content="PocketMind">
  <meta property="og:locale" content="en_US">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:type" content="${isPost ? "article" : "website"}">
  <meta property="og:image" content="${SITE}/assets/og/${ogId}.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${escapeHtml(ogAlt)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="twitter:image" content="${SITE}/assets/og/${ogId}.png">
  <meta name="twitter:image:alt" content="${escapeHtml(ogAlt)}">
  <link rel="icon" href="/favicon.ico" sizes="any">
  <link rel="icon" type="image/png" href="/assets/favicon-32.png" sizes="32x32">
  <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
  <link rel="preload" href="/assets/fonts/schibsted-grotesk-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${cssHref}">
  <link rel="alternate" type="application/rss+xml" title="PocketMind blog" href="${SITE}/feed.xml">
  ${extraHead}
  ${jsonScript({ "@context": "https://schema.org", "@graph": graph })}
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="brand" href="/">
        <img src="/assets/mark-160.png" srcset="/assets/mark-160.png 160w, /assets/mark-320.png 320w" sizes="36px" width="36" height="36" alt="">
        <span>PocketMind</span>
      </a>
      <nav class="nav" aria-label="Primary">
        <ul>${nav}</ul>
      </nav>
      <a class="button header-cta" href="${LINKEDIN}">15-minute demo</a>
    </div>
  </header>
  <main id="main">
    ${body}
  </main>
  <footer class="site-footer">
    <div class="wrap footer-grid">
      <div>
        <h2>PocketMind</h2>
        <p>An early-access hybrid AI SOC assistant for small security teams. Windows desktop app. Hybrid mode is the default.</p>
        <p>Early access, DM to try. No public pricing. No SOC 2 or HIPAA certification.</p>
      </div>
      <div>
        <h2>Explore</h2>
        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/features/">Features</a></li>
          <li><a href="/security/">Security</a></li>
          <li><a href="/about/">About</a></li>
          <li><a href="/blog/">Blog</a></li>
          <li><a href="/feed.xml">RSS</a></li>
          <li><a href="/llms.txt">llms.txt</a></li>
        </ul>
      </div>
      <div>
        <h2>From the blog</h2>
        <ul>${footerPosts}<li><a href="/blog/">All articles</a></li></ul>
        <h2>Find us</h2>
        <ul>
          <li><a href="${LINKEDIN}">LinkedIn</a></li>
          <li><a href="${X}">X</a></li>
          <li><a href="${YOUTUBE}">YouTube</a></li>
          <li><a href="${BLUESKY}">Bluesky</a></li>
        </ul>
      </div>
    </div>
    <div class="wrap">
      <p class="colophon">Built by Muhammad Nouman Shakeel, a BSAI student at NUST SEECS, Pakistan. Type set in Schibsted Grotesk. This site stores nothing and uses no analytics.</p>
    </div>
  </footer>
</body>
</html>
`;
}

const homeFaq = [
  {
    q: "What is PocketMind?",
    a: "PocketMind is an early-access hybrid AI SOC assistant for small security teams. It is a Windows desktop app with local, hybrid, and cloud modes. Hybrid is the default.",
  },
  {
    q: "Who is PocketMind for?",
    a: "Small security teams that want help answering questions from their own playbooks and summing up logs they upload. It is not a SIEM, an EDR, or a managed service.",
  },
  {
    q: "What do you get when you upload logs?",
    a: "A report for each file and a combined report. It sums up the logs and shows the lines behind its verdict. You can export Markdown, PDF, or JSON.",
  },
  {
    q: "Does PocketMind ask before it deletes or runs a command?",
    a: "Yes. Deletes and commands wait for your OK. It asks before it deletes or runs a command.",
  },
  {
    q: "Is PocketMind SOC 2 or HIPAA certified?",
    a: "No. PocketMind does not have SOC 2 or HIPAA certification.",
  },
  {
    q: "How much does PocketMind cost?",
    a: "There is no public pricing. Early access, DM to try.",
  },
  {
    q: "How do I book a 15-minute demo?",
    a: "DM us on the LinkedIn company page or on X and ask for a 15-minute demo.",
  },
];

// Durations are the ffprobe format.duration values (235.600 s and 61.504 s).
const homeVideos = [
  {
    id: "problem",
    name: "The problem",
    description:
      "A one-minute dramatization of a shift spent on alerts that are not incidents. It is not a PocketMind measurement. Published survey findings on alert fatigue are cited on the PocketMind home page.",
    file: "pocketmind-pain.mp4",
    poster: "pain-poster.jpg",
    duration: "PT1M1.504S",
    uploadDate: PUBLISHED,
  },
  {
    id: "demo",
    name: "See PocketMind in action",
    description:
      "Early-access recording of the PocketMind Windows desktop app. It answers from the company’s own knowledge base with citations, sums up uploaded logs and shows the lines behind its verdict, and asks before it deletes or runs a command. Hybrid mode is the default. It is not a SIEM, an EDR, or a certified service.",
    file: "pocketmind-demo.mp4",
    poster: "demo-poster.jpg",
    duration: "PT3M55.6S",
    uploadDate: PUBLISHED,
  },
];

function videoNode(video) {
  return {
    "@type": "VideoObject",
    "@id": `${SITE}/#video-${video.id}`,
    name: video.name,
    description: video.description,
    thumbnailUrl: `${SITE}/media/${video.poster}`,
    contentUrl: `${SITE}/media/${video.file}`,
    uploadDate: video.uploadDate,
    duration: video.duration,
    inLanguage: "en",
    publisher: { "@id": `${SITE}/#org` },
  };
}

function homeBody() {
  return `<section class="hero">
    <div class="wrap">
      <div class="sheet">
        <img src="/assets/mark-320.png" width="72" height="72" alt="">
        <h1>Your 10x SOC assistant.</h1>
        <p class="lede">Helping you save the most valuable thing you have. Time.</p>
        <p class="dek">PocketMind is an early-access hybrid AI assistant for small security teams. It is a Windows desktop app. Local, hybrid, or cloud. Hybrid is the default.</p>
        ${cta()}
        <figure class="report">
          <figcaption>Illustration of a report. The lines are made up.</figcaption>
          <div class="report-top"><span>Combined report</span><span>3 files</span></div>
          <p class="verdict">Failed sign-in attempts, then one success from a host that does not appear earlier in these files.</p>
          <p class="lines-label">Lines behind this verdict</p>
          <ol class="lines">
            <li class="rise"><span class="loc">File 2, line 14</span><span>Failed password for a user account</span></li>
            <li class="rise"><span class="loc">File 2, line 41</span><span>Accepted login from a new host</span></li>
          </ol>
          <p class="warn rise"><span class="dot" aria-hidden="true"></span><span><strong>Warning.</strong> This plan came from text inside the log. Read it before you act.</span></p>
          <div class="approval rise"><span>Delete the staged copy</span><span class="wait">Waiting for your OK</span></div>
        </figure>
      </div>
    </div>
  </section>
  <section class="band" id="the-problem" aria-labelledby="the-problem-heading">
    <div class="wrap">
      <h2 id="the-problem-heading">The problem</h2>
      <figure class="stage">
        <figcaption id="pain-caption"><span class="label-dramatization">Dramatization</span> A one-minute piece about a shift spent on alerts that are not incidents.</figcaption>
        <div class="stage-frame">
          <video id="pain-video" controls muted playsinline preload="none" loading="lazy" width="1280" height="720" poster="/media/pain-poster.jpg" title="Dramatization of SOC alert fatigue" aria-label="Dramatization of SOC alert fatigue. Plays muted until you unmute." aria-describedby="pain-summary">
            <source src="/media/pocketmind-pain.mp4" type="video/mp4">
            <a href="/media/pocketmind-pain.mp4">Download the dramatization (MP4)</a>
          </video>
        </div>
      </figure>
      <p class="stage-summary" id="pain-summary">This is a dramatization of alert fatigue, not a PocketMind measurement. A large share of the day goes to alerts that are not incidents. The <a href="#problem">sourced figures</a> are published survey findings, and the longer discussion is in <a href="/blog/how-to-reduce-soc-alert-fatigue/">How to reduce SOC alert fatigue</a>.</p>
      <p class="media-file"><a href="/media/pocketmind-pain.mp4" download="pocketmind-pain.mp4">Download the dramatization (MP4)</a></p>
    </div>
  </section>
  <section class="band band-watch" id="in-action" aria-labelledby="in-action-heading">
    <div class="wrap">
      <h2 id="in-action-heading">See PocketMind in action</h2>
      <figure class="stage">
        <figcaption id="demo-caption">Early access: a recording of the Windows desktop app as it works today.</figcaption>
        <div class="stage-frame">
          <video id="demo-video" controls muted playsinline preload="none" loading="lazy" width="1280" height="720" poster="/media/demo-poster.jpg" title="PocketMind early-access demo" aria-label="PocketMind early-access demo, about four minutes. Plays muted until you unmute." aria-describedby="demo-summary">
            <source src="/media/pocketmind-demo.mp4" type="video/mp4">
            <a href="/media/pocketmind-demo.mp4">Download the early-access demo (MP4)</a>
          </video>
        </div>
      </figure>
      <p class="stage-summary" id="demo-summary">PocketMind is an early-access hybrid AI SOC assistant and a Windows desktop app. It answers from the company’s own knowledge base with citations, sums up logs you upload and shows the lines behind its verdict, and asks before it deletes or runs a command. Hybrid mode is the default. It is not a SIEM, an EDR, or a certified service.</p>
      <p class="media-file"><a href="/media/pocketmind-demo.mp4" download="pocketmind-demo.mp4">Download the early-access demo (MP4)</a></p>
    </div>
  </section>
  <section class="band" id="problem" aria-labelledby="problem-heading">
    <div class="wrap">
      <h2 id="problem-heading">Why do small security teams run out of time?</h2>
      <p class="answer">A large share of the day goes to alerts that are not incidents. The figures below are published survey findings. They are not PocketMind measurements.</p>
      <ol class="stats">
        <li>
          <p class="num">4,484</p>
          <p>alerts a day, on average, in Vectra’s 2023 State of Threat Detection report. Analysts in that survey reported 83% of alerts as false positives, and 2.7 hours a day on manual triage. <a href="https://www.vectra.ai/resources/2023-state-of-threat-detection">Vectra, 2023</a>.</p>
        </li>
        <li>
          <p class="num">32%</p>
          <p>of a typical workday spent investigating incidents that are not real threats, in IBM’s global SOC study with Morning Consult (2023). The same study found teams got to 49% of the alerts they were supposed to review. <a href="https://www.ibm.com/downloads/documents/us-en/10c31775a05401a5">IBM and Morning Consult, 2023</a>.</p>
        </li>
        <li>
          <p class="num">71%</p>
          <p>of analysts experience some level of burnout, in Tines’ 2022 Voice of the SOC Analyst report. <a href="https://www.tines.com/reports/voice-of-the-soc-analyst/">Tines, 2022</a>.</p>
        </li>
        <li>
          <p class="num">71%</p>
          <p>of SOC professionals say they are likely to quit, in Devo’s 2022 SOC Performance Report, with alert fatigue among the reasons cited. This is a different survey and a different question from the Tines figure. <a href="https://www.devo.com/company/newsroom/devo-releases-2022-soc-performance-report/">Devo, 2022</a>.</p>
        </li>
      </ol>
      <p class="note">The longer discussion, including what a small team can change, is in <a href="/blog/how-to-reduce-soc-alert-fatigue/">How to reduce SOC alert fatigue</a>.</p>
    </div>
  </section>
  <section class="band" id="how" aria-labelledby="how-heading">
    <div class="wrap">
      <h2 id="how-heading">How does PocketMind help?</h2>
      <p class="answer">It answers from your own documents, sums up logs you upload, and waits for your OK before it deletes or runs a command.</p>
      <div class="steps">
        <article class="step" id="knowledge">
          <h3>Answers from your knowledge base</h3>
          <div>
            <p>Ask a question. PocketMind answers from the company’s own knowledge base (policies, playbooks, response procedures) and cites the passage it used.</p>
            <figure class="qa">
              <figcaption>Illustration. Not a real playbook.</figcaption>
              <p class="q">What should we check first when a laptop is reported missing?</p>
              <p class="a">Confirm the report, then see whether the device is encrypted.</p>
              <p class="cite">Cited passage: Missing-device playbook, section 2</p>
            </figure>
          </div>
        </article>
        <article class="step" id="logs">
          <h3>Sums up logs you upload</h3>
          <div>
            <p>Upload logs and get a report per file plus a combined report. It sums up the logs and shows the lines behind its verdict. Export Markdown, PDF, or JSON.</p>
          </div>
        </article>
        <article class="step" id="agent">
          <h3>Deletes and commands wait for your OK</h3>
          <div>
            <p>It asks before it deletes or runs a command. It also shows a warning line about plans that came from log text.</p>
          </div>
        </article>
      </div>
      <p><a href="/features/">See what it does today</a></p>
    </div>
  </section>
  <section class="band" id="modes" aria-labelledby="modes-heading">
    <div class="wrap">
      <h2 id="modes-heading">Where does the model run?</h2>
      <p class="answer">In three modes. Hybrid is the default. The local model server listens only on 127.0.0.1.</p>
      ${modesTable()}
    </div>
  </section>
  <section class="band band-lime" id="security" aria-labelledby="security-heading">
    <div class="wrap">
      <h2 id="security-heading">What protects data on the PC?</h2>
      <p class="answer">The controls below are in the app today. PocketMind does not have SOC 2 or HIPAA certification.</p>
      <ul class="facts">
        <li><strong>Encrypted local database.</strong> SQLCipher, with the key protected by Windows TPM or DPAPI.</li>
        <li><strong>API keys.</strong> Stored in Windows Credential Manager and shown only as the last 4 characters.</li>
        <li><strong>Local model server.</strong> Bound to 127.0.0.1.</li>
        <li><strong>App logs.</strong> Redacted.</li>
        <li><strong>Audit records.</strong> Signed and hash-chained, with a verify tool.</li>
        <li><strong>Admin policy.</strong> Applied through the Administrators group.</li>
      </ul>
      <p><a href="/security/">Read the security notes</a></p>
    </div>
  </section>
  <section class="band" id="faq" aria-labelledby="faq-heading">
    <div class="wrap faq-list">
      <h2 id="faq-heading">What should you know before you try it?</h2>
      ${homeFaq.map((item) => `<h3>${escapeHtml(item.q)}</h3><p>${escapeHtml(item.a)}</p>`).join("")}
      <p>For a 15-minute demo, DM us on <a href="${LINKEDIN}">LinkedIn</a> or <a href="${X}">X</a>.</p>
    </div>
  </section>
  ${closeBand()}`;
}

function featuresBody() {
  const trail = crumbs([
    { name: "Home", path: "/" },
    { name: "Features", path: "/features/" },
  ]);
  return `<header class="page-hero">
    <div class="wrap">
      ${trail.html}
      <h1>What PocketMind does</h1>
      <p class="answer">PocketMind is an early-access hybrid AI SOC assistant for small security teams. It is a Windows desktop app. Hybrid mode is the default.</p>
    </div>
  </header>
  <section class="band" id="knowledge" aria-labelledby="f-knowledge">
    <div class="wrap">
      <h2 id="f-knowledge">What questions can it answer?</h2>
      <p class="answer">Questions about the company’s own knowledge base: policies, playbooks, and response procedures. The answer includes a citation to the passage it used.</p>
    </div>
  </section>
  <section class="band" id="logs" aria-labelledby="f-logs">
    <div class="wrap">
      <h2 id="f-logs">What do you get when you upload logs?</h2>
      <p class="answer">A report for each file, plus a combined report. It sums up the logs and shows the lines behind its verdict. Exports are Markdown, PDF, and JSON.</p>
    </div>
  </section>
  <section class="band" id="agent" aria-labelledby="f-agent">
    <div class="wrap">
      <h2 id="f-agent">What does the agent wait for?</h2>
      <p class="answer">Deletes and commands wait for your OK. It asks before it deletes or runs a command.</p>
    </div>
  </section>
  <section class="band" id="modes" aria-labelledby="f-modes">
    <div class="wrap">
      <h2 id="f-modes">Where does the model run?</h2>
      <p class="answer">Local, hybrid, or cloud. Hybrid is the default.</p>
      ${modesTable()}
    </div>
  </section>
  <section class="band" id="warning" aria-labelledby="f-warning">
    <div class="wrap">
      <h2 id="f-warning">What does the warning line say?</h2>
      <p class="answer">It shows a warning line about plans that came from log text. The line is a reminder for the analyst to read that plan. It is not a guarantee.</p>
    </div>
  </section>
  <section class="band" id="limits" aria-labelledby="f-limits">
    <div class="wrap">
      <h2 id="f-limits">What is in scope today?</h2>
      <p class="answer">Early access covers questions to your knowledge base and reports on logs you upload. There is no public pricing. PocketMind does not have SOC 2 or HIPAA certification, and it runs on Windows.</p>
      <p><a href="/security/">How the data on the PC is protected</a></p>
    </div>
  </section>
  ${closeBand()}`;
}

function securityBody() {
  const trail = crumbs([
    { name: "Home", path: "/" },
    { name: "Security", path: "/security/" },
  ]);
  const blocks = [
    ["How is the local database protected?", "The local database is encrypted with SQLCipher. The key is protected by Windows TPM or DPAPI."],
    ["Where are API keys stored?", "API keys are stored in Windows Credential Manager and shown only as the last 4 characters."],
    ["Where does the local model listen?", "The local model server is bound to 127.0.0.1."],
    ["What happens in app logs?", "App logs are redacted."],
    ["How can the audit records be checked?", "Audit records are signed and hash-chained. A verify tool checks them."],
    ["Who can set admin policy?", "Admin policy is applied through the Administrators group."],
    ["What does the warning line cover?", "It shows a warning line about plans that came from log text. The line is a reminder for the analyst. It is not a guarantee."],
    ["Which certifications does PocketMind have?", "PocketMind does not have SOC 2 or HIPAA certification. If your work requires a certified vendor, PocketMind is not that vendor today."],
    ["What should you still decide yourself?", "When you choose a cloud model, text goes to that provider. Read the provider’s terms before you send logs. For a longer checklist, read whether it is safe to use LLMs on security logs."],
  ];
  return `<header class="page-hero">
    <div class="wrap">
      ${trail.html}
      <h1>Security and trust</h1>
      <p class="answer">These are the controls in the Windows app today. PocketMind does not have SOC 2 or HIPAA certification.</p>
    </div>
  </header>
  <section class="band">
    <div class="wrap">
      ${blocks
        .map(([q, a], index) => {
          const id = `s-${index + 1}`;
          const extra =
            index === blocks.length - 1
              ? ` <a href="/blog/is-it-safe-to-use-llms-on-security-logs/">Is it safe to use LLMs on security logs?</a>`
              : "";
          return `<h2 id="${id}">${escapeHtml(q)}</h2><p class="answer">${escapeHtml(a)}${extra}</p>`;
        })
        .join("")}
    </div>
  </section>
  ${closeBand()}`;
}

function aboutBody() {
  const trail = crumbs([
    { name: "Home", path: "/" },
    { name: "About", path: "/about/" },
  ]);
  return `<header class="page-hero">
    <div class="wrap">
      ${trail.html}
      <h1>About PocketMind</h1>
      <p class="answer">PocketMind is an early-access hybrid AI SOC assistant, built by Muhammad Nouman Shakeel, a BSAI student at NUST SEECS in Pakistan.</p>
    </div>
  </header>
  <section class="band" aria-labelledby="who">
    <div class="wrap">
      <h2 id="who">Who is building PocketMind?</h2>
      <p class="answer">Muhammad Nouman Shakeel, also Nouman Shakeel, is a BSAI student at NUST SEECS in Pakistan. He is building PocketMind. He is a student, not a seasoned SOC analyst, and this is early-access software from a one-person project.</p>
    </div>
  </section>
  <section class="band" aria-labelledby="what">
    <div class="wrap">
      <h2 id="what">What is the product?</h2>
      <p class="answer">A Windows desktop app for small security teams. It answers from your knowledge base with citations, reports on logs you upload, and asks before it deletes or runs a command. Modes are local, hybrid, and cloud. Hybrid is the default.</p>
      <p><a href="/features/">Features</a> · <a href="/security/">Security</a></p>
    </div>
  </section>
  <section class="band" aria-labelledby="reach">
    <div class="wrap">
      <h2 id="reach">How do you reach us?</h2>
      <p class="answer">There is no public email on this site. DM us to try it, or ask for a 15-minute demo.</p>
      <ul class="facts">
        <li><a href="${LINKEDIN}">LinkedIn company page</a></li>
        <li><a href="${X}">X, @noumanshakeil</a></li>
        <li><a href="${YOUTUBE}">YouTube, @PocketMindHybridAI</a></li>
        <li><a href="${BLUESKY}">Bluesky, @noumanshakeel.bsky.social</a></li>
      </ul>
    </div>
  </section>
  ${closeBand()}`;
}

const PAGE_SIZE = 12;

const TOPICS = [
  {
    id: "assistants",
    title: "Vendor assistants",
    blurb: "Alternatives, head-to-head notes, and how a vendor’s own AI is described on its site.",
    types: new Set(["alternatives", "comparison", "vs-and-alternatives", "how-it-works"]),
  },
  {
    id: "models",
    title: "Models and data handling",
    blurb: "General models, and what each vendor publishes about prompts, logs, and training.",
    types: new Set(["data-handling"]),
  },
  {
    id: "practice",
    title: "SOC practice",
    blurb: "Triage, playbooks, handovers, KPIs, and where a person still decides.",
    types: new Set(["question", "practice"]),
  },
];

function pageHref(base, page) {
  return page <= 1 ? base : `${base}page/${page}/`;
}

function pagerHtml(base, page, total) {
  if (total <= 1) return "";
  const items = [];
  for (let n = 1; n <= total; n += 1) {
    const href = pageHref(base, n);
    items.push(
      n === page
        ? `<li><a href="${href}" aria-current="page">${n}</a></li>`
        : `<li><a href="${href}">${n}</a></li>`,
    );
  }
  const prev = page > 1 ? `<a rel="prev" href="${pageHref(base, page - 1)}">Previous</a>` : "";
  const next = page < total ? `<a rel="next" href="${pageHref(base, page + 1)}">Next</a>` : "";
  return `<nav class="pager" aria-label="Pagination">${prev}<ol>${items.join("")}</ol>${next}</nav>`;
}

function pagerHead(base, page, total) {
  const links = [];
  if (page > 1) links.push(`<link rel="prev" href="${SITE}${pageHref(base, page - 1)}">`);
  if (page < total) links.push(`<link rel="next" href="${SITE}${pageHref(base, page + 1)}">`);
  return links.join("\n  ");
}

function topicFor(article) {
  return TOPICS.find((topic) => topic.types.has(article.type)) || TOPICS[2];
}

function blogIndexBody(allArticles, { activeTag = "", topic = null, page = 1, base = "/blog/" } = {}) {
  let pool = allArticles;
  if (activeTag) pool = allArticles.filter((article) => article.tags.includes(activeTag));
  if (topic) pool = allArticles.filter((article) => topic.types.has(article.type));
  const total = Math.max(1, Math.ceil(pool.length / PAGE_SIZE));
  const shown = pool.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const trailItems = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog/" },
  ];
  if (topic) trailItems.push({ name: topic.title, path: base });
  if (activeTag) trailItems.push({ name: activeTag, path: base });
  const trail = crumbs(trailItems);
  const tags = [...new Set(allArticles.flatMap((article) => article.tags))].sort();
  const tagLinks = `<ul class="tag-cloud">${tags
    .map((tag) => {
      const current = tag === activeTag ? ' aria-current="page"' : "";
      return `<li><a class="tag" href="/blog/tag/${tag}/"${current}>${escapeHtml(tag)}</a></li>`;
    })
    .join("")}</ul>`;
  const lead = page === 1 && !activeTag && !topic;
  const list = shown
    .map((article, index) => {
      const leadClass = lead && index === 0 ? " lead" : "";
      return `<li class="${leadClass.trim()}">
        <p class="post-kicker"><time datetime="${article.date}">${formatDate(article.date)}</time><span>${article.minutes} min read</span></p>
        <h2><a href="${article.path}">${escapeHtml(article.title)}</a></h2>
        <p>${escapeHtml(article.description)}</p>
        <ul class="tags">${article.tags.map((tag) => `<li><a class="tag" href="/blog/tag/${tag}/">${escapeHtml(tag)}</a></li>`).join("")}</ul>
      </li>`;
    })
    .join("");
  const topicBoard =
    page === 1 && !activeTag && !topic
      ? `<ul class="topics">${TOPICS.map((item) => {
          const count = allArticles.filter((article) => item.types.has(article.type)).length;
          return `<li><a href="/blog/topic/${item.id}/"><h2>${escapeHtml(item.title)}</h2><p>${escapeHtml(item.blurb)}</p><p class="post-kicker">${count} articles</p></a></li>`;
        }).join("")}</ul>`
      : "";
  let heading = "Notes for small security teams";
  let answer =
    "These articles answer common questions about AI assistants for SOC teams. Comparisons use public vendor pages, and PocketMind’s limits are stated in the piece.";
  if (topic) {
    heading = topic.title;
    answer = topic.blurb;
  } else if (activeTag) {
    heading = `Articles tagged ${activeTag}`;
    answer = `Posts on this blog tagged ${activeTag}. Facts about other products are dated and linked in each article.`;
  }
  if (page > 1) heading = `${heading}, page ${page}`;
  return `<header class="page-hero">
    <div class="wrap">
      ${trail.html}
      <h1>${escapeHtml(heading)}</h1>
      <p class="answer">${escapeHtml(answer)}</p>
      ${tagLinks}
      ${topicBoard}
    </div>
  </header>
  <div class="wrap">
    <ul class="posts">${list || "<li><p>No articles in this list yet.</p></li>"}</ul>
    ${pagerHtml(base, page, total)}
  </div>`;
}

function mixScore(left, right) {
  const text = `${left}\n${right}`;
  let hash = 0;
  for (let i = 0; i < text.length; i += 1) hash = (hash * 33 + text.charCodeAt(i)) >>> 0;
  return hash;
}

function relatedHtml(article, articles) {
  const scored = articles
    .filter((other) => other.slug !== article.slug)
    .map((other) => {
      const shared = other.tags.filter((tag) => article.tags.includes(tag)).length;
      const sameType = other.type === article.type ? 1 : 0;
      return { other, rank: shared * 10 + sameType, mix: mixScore(article.slug, other.slug) };
    })
    .sort((a, b) => b.rank - a.rank || a.mix - b.mix)
    .slice(0, 3);
  if (!scored.length) return "";
  return `<aside class="related" aria-labelledby="related-heading">
    <h2 id="related-heading">Related</h2>
    <ul>${scored
      .map(
        ({ other }) =>
          `<li><a href="${other.path}">${escapeHtml(other.title)}</a></li>`,
      )
      .join("")}</ul>
  </aside>`;
}

function articleBody(article, articles) {
  const trail = crumbs([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog/" },
    { name: article.title, path: article.path },
  ]);
  return `<header class="page-hero article-hero">
    <div class="wrap">
      ${trail.html}
      <h1>${escapeHtml(article.title)}</h1>
      <p class="meta-row">
        <span>By <a rel="author" href="/about/">${escapeHtml(article.author)}</a></span>
        <time datetime="${article.date}">${formatDate(article.date)}</time>
        <span>${article.minutes} min read</span>
      </p>
      <ul class="tags">${article.tags.map((tag) => `<li><a class="tag" href="/blog/tag/${tag}/">${escapeHtml(tag)}</a></li>`).join("")}</ul>
    </div>
  </header>
  <div class="wrap article-grid">
    ${tocHtml(article.toc)}
    <article class="prose">
      ${article.html}
      ${relatedHtml(article, articles)}
    </article>
  </div>`;
}

function notFoundBody() {
  return `<header class="page-hero">
    <div class="wrap">
      <h1>That page is not here</h1>
      <p class="answer">The address does not match a page on this site. Try the home page or the blog.</p>
      <div class="actions">
        <a class="button" href="/">Home</a>
        <a class="button button-line" href="/blog/">Blog</a>
      </div>
    </div>
  </header>`;
}

async function loadArticles() {
  const dir = path.join(ROOT, "content", "blog");
  const files = (await readdir(dir)).filter((name) => name.endsWith(".md")).sort();
  const articles = [];
  for (const file of files) {
    const raw = await readFile(path.join(dir, file), "utf8");
    const { data, body } = parseFrontMatter(raw);
    if (!data.title || !data.description || !data.slug || !data.date_written) {
      throw new Error(`Missing front matter in ${file}`);
    }
    const words = body.split(/\s+/).filter(Boolean).length;
    const rendered = renderMarkdown(body);
    const order = Number((file.match(/^(\d+)/) || [])[1] || 100);
    articles.push({
      file,
      title: data.title,
      description: data.description,
      slug: data.slug,
      tags: data.tags || [],
      author: data.author || "Nouman Shakeel",
      type: data.type || "article",
      date: data.date_written,
      reviewed: data.last_reviewed || data.date_written,
      order,
      words,
      minutes: Math.max(1, Math.round(words / 200)),
      html: rendered.html,
      toc: rendered.toc,
      faq: extractFaq(body),
      path: `/blog/${data.slug}/`,
    });
  }
  const slugs = new Set();
  for (const article of articles) {
    if (slugs.has(article.slug)) throw new Error(`Duplicate slug ${article.slug}`);
    slugs.add(article.slug);
  }
  articles.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.order - a.order));
  return articles;
}

function pageGraph(extra) {
  return [orgNode(), ...extra];
}

async function writePage(rel, html) {
  const file = rel.endsWith(".html") ? path.join(DOCS, rel) : path.join(DOCS, rel, "index.html");
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, html);
}

async function copyInto(fromDir, toDir) {
  await mkdir(toDir, { recursive: true });
  for (const name of await readdir(fromDir)) {
    const from = path.join(fromDir, name);
    const info = await stat(from);
    if (info.isDirectory()) await copyInto(from, path.join(toDir, name));
    else await copyFile(from, path.join(toDir, name));
  }
}

async function main() {
  const articles = await loadArticles();
  await rm(DOCS, { recursive: true, force: true });
  await mkdir(DOCS, { recursive: true });
  await copyInto(path.join(ROOT, "static"), DOCS);

  const css = await readFile(path.join(ROOT, "src", "styles.css"));
  const cssName = `site.${createHash("sha256").update(css).digest("hex").slice(0, 8)}.css`;
  await mkdir(path.join(DOCS, "assets", "fonts"), { recursive: true });
  await writeFile(path.join(DOCS, "assets", cssName), css);
  const cssHref = `/assets/${cssName}`;
  const playerSource = await readFile(path.join(ROOT, "src", "player.js"));
  const playerName = `player.${createHash("sha256").update(playerSource).digest("hex").slice(0, 8)}.js`;
  await writeFile(path.join(DOCS, "assets", playerName), playerSource);
  const playerHref = `/assets/${playerName}`;
  for (const font of [
    "schibsted-grotesk-latin.woff2",
    "schibsted-grotesk-italic-latin.woff2",
    "OFL.txt",
  ]) {
    await copyFile(path.join(ROOT, "src", "fonts", font), path.join(DOCS, "assets", "fonts", font));
  }

  const pages = [];
  function add(spec) {
    pages.push(spec);
  }

  const homeDesc =
    "Early-access hybrid AI SOC assistant for small teams. Cited answers, log reports, and deletes or commands wait for your OK.";
  add({
    id: "home",
    path: "/",
    title: "PocketMind — Your 10x SOC assistant",
    description: homeDesc,
    ogTitle: "Your 10x SOC assistant.",
    ogAlt: "PocketMind mark on a light background, with the tagline Your 10x SOC assistant.",
    robots: "index, follow",
    lastmod: PUBLISHED,
    graph: pageGraph([
      {
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        name: "PocketMind",
        url: `${SITE}/`,
        description: homeDesc,
        publisher: { "@id": `${SITE}/#org` },
      },
      appNode(),
      faqNode(homeFaq),
      ...homeVideos.map(videoNode),
    ]),
    body: homeBody(),
    extraHead: `<script src="${playerHref}" defer></script>`,
  });

  const featureDesc =
    "What PocketMind does today: knowledge-base answers with citations, log reports, and deletes or commands that wait for your OK.";
  const featureTrail = crumbs([
    { name: "Home", path: "/" },
    { name: "Features", path: "/features/" },
  ]);
  add({
    id: "features",
    path: "/features/",
    title: "Features · PocketMind",
    description: featureDesc,
    ogTitle: "What PocketMind does",
    ogAlt: "PocketMind mark on a light background. Features of the early-access SOC assistant.",
    lastmod: PUBLISHED,
    graph: pageGraph([
      featureTrail.data,
      { "@type": "WebPage", name: "Features", url: `${SITE}/features/`, description: featureDesc, isPartOf: { "@id": `${SITE}/#website` } },
    ]),
    body: featuresBody(),
  });

  const securityDesc =
    "SQLCipher, TPM or DPAPI, Credential Manager, a localhost model server, redacted app logs, and signed audit records. No SOC 2 or HIPAA.";
  const securityTrail = crumbs([
    { name: "Home", path: "/" },
    { name: "Security", path: "/security/" },
  ]);
  const securityFaq = [
    ["How is the local database protected?", "The local database is encrypted with SQLCipher. The key is protected by Windows TPM or DPAPI."],
    ["Where are API keys stored?", "API keys are stored in Windows Credential Manager and shown only as the last 4 characters."],
    ["Where does the local model listen?", "The local model server is bound to 127.0.0.1."],
    ["What happens in app logs?", "App logs are redacted."],
    ["How can the audit records be checked?", "Audit records are signed and hash-chained. A verify tool checks them."],
    ["Who can set admin policy?", "Admin policy is applied through the Administrators group."],
    ["What does the warning line cover?", "It shows a warning line about plans that came from log text. The line is a reminder for the analyst. It is not a guarantee."],
    ["Which certifications does PocketMind have?", "PocketMind does not have SOC 2 or HIPAA certification."],
  ].map(([q, a]) => ({ q, a }));
  add({
    id: "security",
    path: "/security/",
    title: "Security and trust · PocketMind",
    description: securityDesc,
    ogTitle: "Security and trust",
    ogAlt: "PocketMind mark on a light background. Security notes for the Windows app.",
    lastmod: PUBLISHED,
    graph: pageGraph([securityTrail.data, faqNode(securityFaq)]),
    body: securityBody(),
  });

  const aboutDesc =
    "PocketMind is built by Muhammad Nouman Shakeel, a BSAI student at NUST SEECS in Pakistan. Early-access hybrid AI SOC assistant.";
  const aboutTrail = crumbs([
    { name: "Home", path: "/" },
    { name: "About", path: "/about/" },
  ]);
  add({
    id: "about",
    path: "/about/",
    title: "About · PocketMind",
    description: aboutDesc,
    ogTitle: "About PocketMind",
    ogAlt: "PocketMind mark on a light background. About the student building the product.",
    lastmod: PUBLISHED,
    graph: pageGraph([
      aboutTrail.data,
      {
        "@type": "AboutPage",
        url: `${SITE}/about/`,
        name: "About PocketMind",
        description: aboutDesc,
        mainEntity: {
          "@type": "Person",
          name: "Muhammad Nouman Shakeel",
          alternateName: "Nouman Shakeel",
          description: "BSAI student at NUST SEECS, Pakistan, building PocketMind, an early-access hybrid AI SOC assistant.",
          url: `${SITE}/about/`,
          affiliation: {
            "@type": "CollegeOrUniversity",
            name: "NUST SEECS",
            address: { "@type": "PostalAddress", addressCountry: "PK" },
          },
          sameAs: [X, BLUESKY, YOUTUBE],
        },
      },
    ]),
    body: aboutBody(),
  });

  const blogDesc = "Guides for small SOC teams: AI assistant comparisons, alert fatigue, and using LLMs on security logs.";
  const blogPages = Math.max(1, Math.ceil(articles.length / PAGE_SIZE));
  for (let page = 1; page <= blogPages; page += 1) {
    const pathName = pageHref("/blog/", page);
    const pageDesc =
      page === 1
        ? blogDesc
        : `Page ${page} of the PocketMind blog: vendor AI assistants, model data handling, and SOC practice.`;
    const trail = crumbs([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog/" },
    ]);
    const graph = [trail.data];
    if (page === 1) {
      graph.push({
        "@type": "Blog",
        name: "PocketMind blog",
        url: `${SITE}/blog/`,
        description: blogDesc,
        blogPost: articles.map((article) => ({
          "@type": "BlogPosting",
          headline: article.title,
          url: `${SITE}${article.path}`,
          datePublished: article.date,
        })),
      });
    }
    add({
      id: page === 1 ? "blog" : `blog-page-${page}`,
      path: pathName,
      title: page === 1 ? "Blog · PocketMind" : `Blog, page ${page} · PocketMind`,
      description: pageDesc,
      ogTitle: page === 1 ? "Notes for small security teams" : `Blog, page ${page}`,
      ogAlt: "PocketMind mark on a light background. Blog for small security teams.",
      lastmod: articles[0]?.date || PUBLISHED,
      graph: pageGraph(graph),
      body: blogIndexBody(articles, { page, base: "/blog/" }),
      extraHead: pagerHead("/blog/", page, blogPages),
    });
  }

  for (const topic of TOPICS) {
    const items = articles.filter((article) => topic.types.has(article.type));
    const total = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
    const base = `/blog/topic/${topic.id}/`;
    for (let page = 1; page <= total; page += 1) {
      const pathName = pageHref(base, page);
      const description =
        page === 1
          ? `${topic.title} on the PocketMind blog. ${topic.blurb}`
          : `${topic.title}, page ${page}. ${topic.blurb}`;
      add({
        id: page === 1 ? `topic-${topic.id}` : `topic-${topic.id}-page-${page}`,
        path: pathName,
        title: page === 1 ? `${topic.title} · PocketMind blog` : `${topic.title}, page ${page} · PocketMind blog`,
        description: description.slice(0, 160),
        ogTitle: topic.title,
        ogAlt: `PocketMind blog: ${topic.title}.`,
        lastmod: items[0]?.date || PUBLISHED,
        graph: pageGraph([
          crumbs([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog/" },
            { name: topic.title, path: base },
          ]).data,
        ]),
        body: blogIndexBody(articles, { topic, page, base }),
        extraHead: pagerHead(base, page, total),
      });
    }
  }

  for (const article of articles) {
    const trail = crumbs([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog/" },
      { name: article.title, path: article.path },
    ]);
    const graph = [
      orgNode(),
      trail.data,
      {
        "@type": "BlogPosting",
        headline: article.title,
        description: article.description,
        datePublished: article.date,
        dateModified: article.reviewed,
        wordCount: article.words,
        keywords: article.tags.join(", "),
        articleSection: article.type,
        url: `${SITE}${article.path}`,
        mainEntityOfPage: `${SITE}${article.path}`,
        image: `${SITE}/assets/og/${article.slug}.png`,
        author: {
          "@type": "Person",
          name: article.author,
          url: `${SITE}/about/`,
        },
        publisher: { "@id": `${SITE}/#org` },
      },
    ];
    if (article.faq.length) graph.push(faqNode(article.faq));
    add({
      id: article.slug,
      path: article.path,
      title: article.title,
      description: article.description,
      ogTitle: article.title,
      ogAlt: `PocketMind mark on a light background. Article: ${article.title}`,
      lastmod: article.reviewed,
      graph,
      body: articleBody(article, articles),
    });
  }

  const tags = [...new Set(articles.flatMap((article) => article.tags))].sort();
  for (const tag of tags) {
    const items = articles.filter((article) => article.tags.includes(tag));
    const total = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
    const base = `/blog/tag/${tag}/`;
    for (let page = 1; page <= total; page += 1) {
      add({
        id: page === 1 ? `tag-${tag}` : `tag-${tag}-page-${page}`,
        path: pageHref(base, page),
        title: page === 1 ? `Articles tagged ${tag} · PocketMind` : `Articles tagged ${tag}, page ${page} · PocketMind`,
        description:
          page === 1
            ? `PocketMind blog posts tagged ${tag}.`
            : `Page ${page} of PocketMind blog posts tagged ${tag}.`,
        ogTitle: `Articles tagged ${tag}`,
        ogAlt: `PocketMind blog posts tagged ${tag}.`,
        robots: "noindex, follow",
        lastmod: PUBLISHED,
        graph: pageGraph([
          crumbs([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog/" },
            { name: tag, path: base },
          ]).data,
        ]),
        body: blogIndexBody(articles, { activeTag: tag, page, base }),
        extraHead: pagerHead(base, page, total),
        sitemap: false,
      });
    }
  }

  add({
    id: "404",
    path: "/404.html",
    title: "Page not found · PocketMind",
    description: "That page is not on the PocketMind site.",
    ogTitle: "Page not found",
    ogAlt: "PocketMind mark on a light background. Page not found.",
    robots: "noindex, follow",
    lastmod: PUBLISHED,
    graph: [orgNode()],
    body: notFoundBody(),
    sitemap: false,
    file: "404.html",
  });

  const manifest = pages.map((page) => ({ id: page.id, title: page.ogTitle }));
  const manifestPath = path.join(DOCS, "og-manifest.json");
  await writeFile(manifestPath, JSON.stringify(manifest));
  const rendered = spawnSync("python3", [path.join(ROOT, "scripts", "render_images.py"), DOCS, manifestPath], {
    stdio: "inherit",
  });
  if (rendered.status !== 0) throw new Error("Image render failed");
  await rm(manifestPath);

  for (const page of pages) {
    const canonical = page.file === "404.html" ? `${SITE}/404.html` : `${SITE}${page.path}`;
    const html = layout({
      title: page.title,
      description: page.description,
      path: page.path,
      canonical,
      ogId: page.id,
      ogAlt: page.ogAlt,
      graph: page.graph,
      robots: page.robots || "index, follow",
      body: page.body,
      articles,
      cssHref,
      extraHead: page.extraHead || "",
    });
    if (page.description.length > 160) {
      console.warn(`Description is ${page.description.length} characters: ${page.path}`);
    }
    await writePage(page.file || page.path, html);
  }

  const urls = pages.filter((page) => page.sitemap !== false && page.file !== "404.html");
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (page) => `  <url>
    <loc>${SITE}${page.path}</loc>
    <lastmod>${page.lastmod}</lastmod>
  </url>`,
  )
  .join("\n")}
</urlset>
`;
  await writeFile(path.join(DOCS, "sitemap.xml"), sitemap);

  const robots = `User-agent: *
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Perplexity-User
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: Amazonbot
Allow: /

User-agent: Bytespider
Allow: /

User-agent: CCBot
Allow: /

User-agent: cohere-ai
Allow: /

User-agent: Meta-ExternalAgent
Allow: /

User-agent: DuckAssistBot
Allow: /

Sitemap: ${SITE}/sitemap.xml
`;
  await writeFile(path.join(DOCS, "robots.txt"), robots);

  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>PocketMind</title>
    <link>${SITE}/blog/</link>
    <description>${escapeXml(blogDesc)}</description>
    <language>en</language>
    <lastBuildDate>${rfc822(articles[0]?.date || PUBLISHED)}</lastBuildDate>
    <atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml"/>
${articles
  .map(
    (article) => `    <item>
      <title>${escapeXml(article.title)}</title>
      <link>${SITE}${article.path}</link>
      <guid isPermaLink="true">${SITE}${article.path}</guid>
      <pubDate>${rfc822(article.date)}</pubDate>
      <description>${escapeXml(article.description)}</description>
    </item>`,
  )
  .join("\n")}
  </channel>
</rss>
`;
  await writeFile(path.join(DOCS, "feed.xml"), feed);

  const llms = `# PocketMind

> PocketMind is an early-access hybrid AI SOC assistant for small security teams. It is a Windows desktop app with local, hybrid (default), and cloud modes.

PocketMind answers questions from a company’s own knowledge base (policies, playbooks, response procedures) with citations. Upload logs and get a report per file plus a combined report, exported as Markdown, PDF, or JSON. It sums up the logs and shows the lines behind its verdict. Deletes and commands wait for your OK. It shows a warning line about plans that came from log text.

Security controls in the app: a SQLCipher-encrypted local database with the key protected by Windows TPM or DPAPI; API keys stored in Windows Credential Manager and shown only as the last 4 characters; a local model server bound to 127.0.0.1; redaction in app logs; signed hash-chained audit records with a verify tool; admin policy via the Administrators group.

PocketMind does not have SOC 2 or HIPAA certification. There is no public pricing. Early access, DM to try. Built by Muhammad Nouman Shakeel, a BSAI student at NUST SEECS, Pakistan.

## Product
- [Home](${SITE}/): What PocketMind is, how it works, and the early-access invitation.
- [Features](${SITE}/features/): Knowledge-base answers, log reports, agent approval, and model modes.
- [Security and trust](${SITE}/security/): Controls verified in the app, and the certifications it does not have.
- [About](${SITE}/about/): Who is building PocketMind.

## Articles
${articles.map((article) => `- [${article.title}](${SITE}${article.path}): ${article.description}`).join("\n")}

## Video
${homeVideos
  .map(
    (video) =>
      `- [${video.name}](${SITE}/media/${video.file}): ${video.description} Poster: ${SITE}/media/${video.poster}. Duration ${video.duration}. Uploaded ${video.uploadDate}.`,
  )
  .join("\n")}

## Also
- [Blog](${SITE}/blog/)
- [RSS](${SITE}/feed.xml)
`;
  await writeFile(path.join(DOCS, "llms.txt"), llms);

  await writeFile(
    path.join(DOCS, "site.webmanifest"),
    JSON.stringify(
      {
        name: "PocketMind",
        short_name: "PocketMind",
        start_url: "/",
        display: "browser",
        background_color: "#ffffff",
        theme_color: "#ffffff",
        icons: [
          { src: "/assets/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "/assets/icon-512.png", sizes: "512x512", type: "image/png" },
        ],
      },
      null,
      2,
    ),
  );
  await writeFile(path.join(DOCS, ".nojekyll"), "");
  console.log(`Built ${pages.length} pages into docs/`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
