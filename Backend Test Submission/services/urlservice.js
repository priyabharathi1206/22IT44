const crypto = require("crypto");


function generateShortcode(length = 6) {
  return crypto.randomBytes(length).toString("base64url").slice(0, length);
}


function isValidShortcode(shortcode) {
  return /^[a-zA-Z0-9]{3,15}$/.test(shortcode);
}

module.exports = { generateShortcode, isValidShortcode };
