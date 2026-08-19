const express = require("express");
const fetch = require("node-fetch");
const app = express();
const PORT = process.env.PORT || 3000;

const sites = [
  "https://www.google.com",
  "https://www.github.com",
  "https://www.wikipedia.org"
];

app.get("/", async (req, res) => {
  const results = await Promise.all(
    sites.map(async (url) => {
      try {
        const start = Date.now();
        const r = await fetch(url, { timeout: 5000 });
        return { url, status: r.ok ? "UP" : "DOWN", time: Date.now() - start };
      } catch {
        return { url, status: "DOWN", time: null };
      }
    })
  );

  const rows = results
    .map(
      (r) => `<tr>
        <td>${r.url}</td>
        <td style="color:${r.status === "UP" ? "green" : "red"}">${r.status}</td>
        <td>${r.time ? r.time + "ms" : "-"}</td>
      </tr>`
    )
    .join("");

  res.send(`
    <html>
    <head><title>Server Status Dashboard</title></head>
    <body style="font-family:sans-serif;padding:2rem">
      <h1>Server Status Dashboard</h1>
      <table border="1" cellpadding="8" style="border-collapse:collapse">
        <tr><th>Site</th><th>Status</th><th>Response Time</th></tr>
        ${rows}
      </table>
    </body>
    </html>
  `);
});

app.listen(PORT, () => console.log(`Running on port ${PORT}`));