import fs from "node:fs";
import path from "node:path";

const appBuildDir = path.resolve(process.cwd(), ".next", "server", "app");
const publicDir = path.resolve(process.cwd(), "public");

if (!fs.existsSync(appBuildDir)) {
  console.error(`[check-links] Build output not found at ${appBuildDir}`);
  process.exit(1);
}

/** Recursively collect files matching a predicate. */
function walk(dir, predicate, results = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath, predicate, results);
    } else if (predicate(fullPath, entry.name)) {
      results.push(fullPath);
    }
  }
  return results;
}

function normalizeRoute(rawPath) {
  let pathname = rawPath.split("#")[0].split("?")[0];
  if (pathname.length > 1 && pathname.endsWith("/")) {
    pathname = pathname.slice(0, -1);
  }
  return pathname || "/";
}

function hasBadSuffix(pathname) {
  return /-(1|2)$/.test(pathname);
}

// 1. Collect all real built routes from .next/server/app/**/*.html
const htmlFiles = walk(
  appBuildDir,
  (_full, name) => name.endsWith(".html") && !name.startsWith("_")
);

const validRoutes = new Set();
for (const file of htmlFiles) {
  const rel = path.relative(appBuildDir, file).replace(/\\/g, "/");
  let route = "/" + rel.replace(/\.html$/, "");
  if (route === "/index") route = "/";
  validRoutes.add(route);
}

const errors = [];

// 2. Check generated sitemap.xml.body
const sitemapBodyPath = path.join(appBuildDir, "sitemap.xml.body");
if (!fs.existsSync(sitemapBodyPath)) {
  errors.push(`Missing generated sitemap at ${sitemapBodyPath}`);
} else {
  const sitemapXml = fs.readFileSync(sitemapBodyPath, "utf8");
  const locMatches = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)];
  if (locMatches.length === 0) {
    errors.push("Sitemap contains zero <loc> entries.");
  }
  for (const [, rawUrl] of locMatches) {
    let pathname;
    try {
      pathname = normalizeRoute(new URL(rawUrl).pathname);
    } catch {
      errors.push(`Invalid URL in sitemap: ${rawUrl}`);
      continue;
    }
    if (hasBadSuffix(pathname)) {
      errors.push(`Sitemap URL ends with -1 or -2: ${rawUrl}`);
    }
    if (!validRoutes.has(pathname)) {
      errors.push(`Sitemap URL points to non-existent route "${pathname}": ${rawUrl}`);
    }
  }
  console.log(`[check-links] Verified ${locMatches.length} sitemap URLs.`);
}

// 3. Check every internal <a href="..."> across all built HTML pages
const siteHosts = new Set([
  "www.perthwheelchairtaxivan.com.au",
  "perthwheelchairtaxivan.com.au",
]);

let checkedLinks = 0;
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  const pageRoute =
    "/" + path.relative(appBuildDir, file).replace(/\\/g, "/").replace(/\.html$/, "");
  const hrefMatches = [...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/gi)];

  for (const [, rawHref] of hrefMatches) {
    if (
      !rawHref ||
      rawHref.startsWith("#") ||
      rawHref.startsWith("mailto:") ||
      rawHref.startsWith("tel:") ||
      rawHref.startsWith("sms:") ||
      rawHref.startsWith("javascript:")
    ) {
      continue;
    }

    let pathname = null;
    if (rawHref.startsWith("/")) {
      pathname = normalizeRoute(rawHref);
    } else if (/^https?:\/\//i.test(rawHref)) {
      try {
        const u = new URL(rawHref);
        if (!siteHosts.has(u.hostname)) continue;
        pathname = normalizeRoute(u.pathname);
      } catch {
        continue;
      }
    } else {
      continue;
    }

    // Skip Next.js static internals or public asset files (e.g. /images/..., /sitemap.xml)
    if (pathname.startsWith("/_next/")) continue;
    const publicAsset = path.join(publicDir, pathname.replace(/^\//, ""));
    if (pathname !== "/" && fs.existsSync(publicAsset) && fs.statSync(publicAsset).isFile()) {
      continue;
    }

    checkedLinks++;

    if (hasBadSuffix(pathname)) {
      errors.push(`Page ${pageRoute} has internal link ending in -1 or -2: ${rawHref}`);
    }
    if (!validRoutes.has(pathname)) {
      errors.push(
        `Page ${pageRoute} has internal link to non-existent route "${pathname}": ${rawHref}`
      );
    }
  }
}

console.log(
  `[check-links] Verified ${checkedLinks} internal links across ${htmlFiles.length} built pages.`
);

if (errors.length > 0) {
  console.error("\n[check-links] FAILED with the following errors:");
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log("[check-links] All sitemap and internal link checks passed.");

