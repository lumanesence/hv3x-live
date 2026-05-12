const express = require("express");
const axios = require("axios");
const cheerio = require("cheerio");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = 3000;

const ROUTES = ["428", "229", "492", "96"];

app.use(cors());
app.use(express.static(path.join(__dirname, "public")));

async function fetchRoute(route) {
  try {
    const response = await axios.get(`https://lvf.io/?q=${route}`, {
      headers: {
        "User-Agent": "Mozilla/5.0"
      }
    });

    const html = response.data;
    const $ = cheerio.load(html);

    const matches = [];

    $("body")
      .text()
      .split(/\s+/)
      .forEach((word) => {
        const cleaned = word.replace(/[^a-zA-Z0-9]/g, "");

        if (/^HV3\d\d$/i.test(cleaned)) {
          matches.push(cleaned.toUpperCase());
        }
      });

    return {
      route,
      found: matches.length > 0,
      vehicles: [...new Set(matches)]
    };
  } catch (err) {
    return {
      route,
      found: false,
      vehicles: [],
      error: true
    };
  }
}

app.get("/api/check", async (req, res) => {
  const results = await Promise.all(ROUTES.map(fetchRoute));

  res.json({
    updated: new Date(),
    results
  });
});

app.listen(PORT, () => {
  console.log(`hv3xx checker running on http://localhost:${PORT}`);
});