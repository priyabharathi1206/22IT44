const express = require("express");
const router = express.Router();
const {
  createShortUrl,
  getStats,
  redirectShortUrl,
} = require("../controllers/urlcontroller");


router.post("/", createShortUrl);


router.get("/:shortcode", getStats);

router.get("/:shortcode", redirectShortUrl);

module.exports = router;
