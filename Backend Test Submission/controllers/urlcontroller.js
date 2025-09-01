const Url = require("../models/urlmodels");
const { generateShortcode, isValidShortcode } = require("../services/urlservice");


exports.createShortUrl = async (req, res) => {
  try {
    const { url, validity = 30, shortcode } = req.body;

    if (!url) {
      return res.status(400).json({ error: "URL is required" });
    }

    let finalCode = shortcode;
    if (finalCode) {
      if (!isValidShortcode(finalCode)) {
        return res.status(400).json({ error: "Invalid shortcode format" });
      }
      const existing = await Url.findOne({ shortcode: finalCode });
      if (existing) {
        return res.status(409).json({ error: "Shortcode already exists" });
      }
    } else {
      
      do {
        finalCode = generateShortcode();
      } while (await Url.findOne({ shortcode: finalCode }));
    }

    const expiry = new Date(Date.now() + validity * 60000);
    const newUrl = await Url.create({
      originalUrl: url,
      shortcode: finalCode,
      expiry,
    });

    res.status(201).json({
      shortLink: `http://localhost:3000/${newUrl.shortcode}`,
      expiry: newUrl.expiry.toISOString(),
    });
  } catch (err) {
    console.error("Error creating short URL:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};


exports.getStats = async (req, res) => {
  try {
    const { shortcode } = req.params;
    const urlDoc = await Url.findOne({ shortcode });

    if (!urlDoc) {
      return res.status(404).json({ error: "Shortcode not found" });
    }

    res.json({
      originalUrl: urlDoc.originalUrl,
      createdAt: urlDoc.createdAt,
      expiry: urlDoc.expiry,
      totalClicks: urlDoc.clicks.length,
      clickData: urlDoc.clicks,
    });
  } catch (err) {
    console.error("Error fetching stats:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};


exports.redirectShortUrl = async (req, res) => {
  try {
    const { shortcode } = req.params;
    const urlDoc = await Url.findOne({ shortcode });

    if (!urlDoc) {
      return res.status(404).json({ error: "Shortcode not found" });
    }

    if (new Date() > urlDoc.expiry) {
      return res.status(410).json({ error: "Link expired" });
    }

    // Log the click
    urlDoc.clicks.push({
      referrer: req.get("Referrer") || "direct",
      location: req.ip, // (for simplicity, use IP as location)
    });
    await urlDoc.save();

    res.redirect(urlDoc.originalUrl);
  } catch (err) {
    console.error("Error redirecting:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};
