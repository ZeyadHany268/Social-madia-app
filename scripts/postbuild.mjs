// GitHub Pages serves static files only: a deep link such as /bookmarks has no
// file behind it, so Pages answers with 404.html. This writes a 404.html that
// remembers the requested path and sends the browser back to index.html, where
// the inline script in index.html restores it before React Router starts.
// Vercel (vercel.json) and Netlify (public/_redirects) do this with a rewrite
// and never touch this file.
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const dist = "dist";
const html = await readFile(join(dist, "index.html"), "utf8");

// Recover the base the build used ("/" or "/Social-madia-app/") from an asset URL.
const match = html.match(/(?:src|href)="([^"]*?)assets\//);
const base = match ? match[1] : "/";

const fallback = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Connect</title>
    <script>
      (function () {
        var base = ${JSON.stringify(base)};
        var path = location.pathname + location.search + location.hash;
        try {
          sessionStorage.setItem("spa:redirect", path);
        } catch (e) {}
        location.replace(base);
      })();
    </script>
  </head>
  <body>
    <p>Loading <a href="${base}">Connect</a>...</p>
  </body>
</html>
`;

await writeFile(join(dist, "404.html"), fallback, "utf8");
console.log(`postbuild: wrote dist/404.html (base ${base})`);
