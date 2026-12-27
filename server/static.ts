import express, { type Express } from "express";
import fs from "fs";
import path from "path";

const ORIGIN = "https://sitecoreseries.com";

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function serveStatic(app: Express) {
  const distPath = path.resolve(__dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`,
    );
  }

  app.use(express.static(distPath, { index: false }));

  app.use("*", (req, res) => {
    const indexPath = path.resolve(distPath, "index.html");
    const cleanPath = req.path.length > 1 ? req.path.replace(/\/+$/, "") : "/";
    const canonicalUrl = `${ORIGIN}${cleanPath}`;

    const isBlogHub = /^\/blogs\/[a-z0-9-]+$/i.test(cleanPath);
    const isPost = /^\/(posts|post)\/[a-z0-9-]+$/i.test(cleanPath);
    const slugLabel = cleanPath.split("/").pop()?.replace(/-/g, " ") ?? "";

    const title = isBlogHub
      ? `${slugLabel} Guides | SitecoreSeries`
      : isPost
      ? `${slugLabel} | SitecoreSeries`
      : "SitecoreSeries | XM Cloud, Composable DXP & Sitecore Guides";

    const description = isBlogHub
      ? `Architecture notes, tutorials, and production patterns for ${slugLabel}.`
      : isPost
      ? `Technical article on ${slugLabel} from SitecoreSeries.`
      : "Master XM Cloud, Content Hub, and modern Sitecore architecture patterns.";

    let html = fs.readFileSync(indexPath, "utf8");
    const canonicalTag = `<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />`;
    const descTag = `<meta name="description" content="${escapeAttr(description)}" />`;

    html = /<link\s+rel=["']canonical["'][^>]*>/i.test(html)
      ? html.replace(/<link\s+rel=["']canonical["'][^>]*>/i, canonicalTag)
      : html.replace("</head>", `  ${canonicalTag}\n</head>`);

    html = /<meta\s+name=["']description["'][^>]*>/i.test(html)
      ? html.replace(/<meta\s+name=["']description["'][^>]*>/i, descTag)
      : html.replace("</head>", `  ${descTag}\n</head>`);

    html = /<title>.*?<\/title>/i.test(html)
      ? html.replace(/<title>.*?<\/title>/i, `<title>${escapeAttr(title)}</title>`)
      : html.replace("</head>", `  <title>${escapeAttr(title)}</title>\n</head>`);

    res.status(200).set("Content-Type", "text/html; charset=utf-8").send(html);
  });
}