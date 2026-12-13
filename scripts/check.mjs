import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const DOCS = path.join(ROOT, "docs");
const SITE = "https://pocketmind-ai.github.io";

const banned = [
  [/nothing runs/i, "nothing runs"],
  [/nothing happens until/i, "nothing happens until"],
  [/won['’]t retry/i, "won't retry"],
  [/will not retry/i, "will not retry"],
  [/\bdetector\b/i, "detector"],
  [/reads every (line|event)/i, "reads every line/event"],
  [/every claim cites/i, "every claim cites"],
  [/every action/i, "every action"],
  [/asks before it acts/i, "asks before it acts"],
  [/asks first/i, "asks first"],
  [/\boffline\b/i, "offline"],
  [/company-policy steps/i, "company-policy steps"],
  [/company policy steps/i, "company policy steps"],
  [/revok/i, "revoke"],
  [/your own skills/i, "your own skills"],
  [/\bbenchmark/i, "benchmark"],
  [/production[- ]ready/i, "production-ready"],
  [/testimonial/i, "testimonial"],
  [/customer logos?/i, "customer logo"],
  [/mailto:/i, "mailto"],
  [/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i, "email address"],
];

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else files.push(full);
  }
  return files;
}

function resolveLocal(fromFile, href) {
  const hashIndex = href.indexOf("#");
  const hash = hashIndex >= 0 ? decodeURIComponent(href.slice(hashIndex + 1)) : "";
  const raw = hashIndex >= 0 ? href.slice(0, hashIndex) : href;
  if (!raw) return { file: fromFile, hash };
  let urlPath = raw;
  if (raw.startsWith("/")) urlPath = raw;
  else {
    const base = path.posix.dirname(fromFile.slice(DOCS.length).split(path.sep).join("/"));
    urlPath = path.posix.normalize(path.posix.join(base, raw));
    if (!urlPath.startsWith("/")) urlPath = `/${urlPath}`;
  }
  let rel = decodeURIComponent(urlPath);
  if (rel.endsWith("/")) rel += "index.html";
  if (!path.extname(rel)) rel += "/index.html";
  return { file: path.join(DOCS, rel.replace(/^\//, "")), hash };
}

const files = await walk(DOCS);
const htmlFiles = files.filter(
  (file) => file.endsWith(".html") && path.basename(file) !== "googlef095766a7564e4b7.html",
);
const textFiles = files.filter((file) => /\.(html|xml|txt|webmanifest)$/.test(file));
const errors = [];

for (const file of textFiles) {
  const text = await readFile(file, "utf8");
  const rel = path.relative(DOCS, file);
  for (const [pattern, label] of banned) {
    if (pattern.test(text)) {
      const tenxOk = label === "10x" && rel === "index.html";
      if (!tenxOk) errors.push(`${rel}: banned phrase “${label}”`);
    }
  }
  if (/\b10x\b/i.test(text) && rel !== "index.html") {
    errors.push(`${rel}: “10x” appears outside the home page tagline`);
  }
}

const idsIn = new Map();
for (const file of htmlFiles) {
  const text = await readFile(file, "utf8");
  const rel = path.relative(DOCS, file);
  const ids = new Set();
  for (const match of text.matchAll(/\sid="([^"]+)"/g)) {
    if (ids.has(match[1])) errors.push(`${rel}: duplicate id ${match[1]}`);
    ids.add(match[1]);
  }
  idsIn.set(file, ids);
  if (!text.includes("<title>")) errors.push(`${rel}: missing title`);
  if (!text.includes('name="description"')) errors.push(`${rel}: missing description`);
  if (!text.includes('rel="canonical"')) errors.push(`${rel}: missing canonical`);
  if (!text.includes("<h1")) errors.push(`${rel}: missing h1`);
  if ((text.match(/<h1[\s>]/g) || []).length !== 1) errors.push(`${rel}: expected one h1`);
  if (!text.includes("<main")) errors.push(`${rel}: missing main`);
  const desc = text.match(/name="description" content="([^"]*)"/);
  if (desc && desc[1].length > 170) errors.push(`${rel}: description is ${desc[1].length} characters`);
  if (!text.includes(SITE) && rel !== "404.html") errors.push(`${rel}: canonical host missing`);
  for (const match of text.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(match[1]);
      const blob = JSON.stringify(data);
      if (/"price"|aggregateRating|ratingValue/.test(blob)) {
        errors.push(`${rel}: JSON-LD includes price or rating`);
      }
    } catch (error) {
      errors.push(`${rel}: invalid JSON-LD (${error.message})`);
    }
  }
}

for (const file of htmlFiles) {
  const text = await readFile(file, "utf8");
  const rel = path.relative(DOCS, file);
  const refs = [
    ...text.matchAll(/\s(?:href|src|poster)="([^"]+)"/g),
  ].map((match) => match[1]);
  for (const href of refs) {
    if (href.startsWith("mailto:") || href.startsWith("http://") || href.startsWith("https://") || href.startsWith("data:")) {
      continue;
    }
    const { file: target, hash } = resolveLocal(file, href);
    try {
      await stat(target);
    } catch {
      errors.push(`${rel}: broken link ${href}`);
      continue;
    }
    if (hash) {
      const ids = idsIn.get(target) || new Set();
      if (!ids.has(hash)) errors.push(`${rel}: missing anchor ${href}`);
    }
  }
}

const required = [
  "robots.txt",
  "sitemap.xml",
  "llms.txt",
  "feed.xml",
  ".nojekyll",
  "404.html",
  "favicon.ico",
  "googlef095766a7564e4b7.html",
];
for (const name of required) {
  try {
    await stat(path.join(DOCS, name));
  } catch {
    errors.push(`missing ${name}`);
  }
}

const sitemap = await readFile(path.join(DOCS, "sitemap.xml"), "utf8");
const robots = await readFile(path.join(DOCS, "robots.txt"), "utf8");
const llms = await readFile(path.join(DOCS, "llms.txt"), "utf8");
const feed = await readFile(path.join(DOCS, "feed.xml"), "utf8");
if (!robots.includes("Sitemap:")) errors.push("robots.txt has no sitemap");
for (const bot of ["GPTBot", "OAI-SearchBot", "ClaudeBot", "PerplexityBot", "Google-Extended"]) {
  if (!robots.includes(bot)) errors.push(`robots.txt does not name ${bot}`);
}
const articleLinks = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((match) => match[1])
  .filter((loc) => /\/blog\/[^/]+\/$/.test(new URL(loc).pathname));
if (articleLinks.length < 55) errors.push(`sitemap has ${articleLinks.length} article URLs, expected at least 55`);
for (const loc of articleLinks) {
  if (!llms.includes(loc)) errors.push(`llms.txt missing ${loc}`);
  if (!feed.includes(loc)) errors.push(`feed missing ${loc}`);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`Checked ${htmlFiles.length} HTML files. Links, required files, and banned phrases are clean.`);
