/**
 * Submits all URLs from the live sitemap.xml to Bing / IndexNow after deployment.
 * Usage: node web/scripts/submit-indexnow.mjs <indexnow-key>
 */
const key = process.argv[2] || process.env.INDEXNOW_KEY;
const host = "www.perthwheelchairtaxivan.com.au";
const sitemapUrl = `https://${host}/sitemap.xml`;

if (!key) {
  console.error("Usage: node web/scripts/submit-indexnow.mjs <indexnow-key>");
  process.exit(1);
}

async function main() {
  const res = await fetch(sitemapUrl);
  if (!res.ok) throw new Error(`Failed to fetch ${sitemapUrl}: ${res.status}`);
  const xml = await res.text();
  const urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);

  console.log(`Found ${urlList.length} URLs in ${sitemapUrl}. Submitting to IndexNow...`);

  const payload = {
    host,
    key,
    keyLocation: `https://${host}/${key}.txt`,
    urlList,
  };

  const submitRes = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  console.log(`IndexNow response: ${submitRes.status} ${submitRes.statusText}`);
  if (!submitRes.ok) {
    console.error(await submitRes.text());
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
