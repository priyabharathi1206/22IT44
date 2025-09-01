// index.js
import express from "express";
import { Log } from "./logger.js";

const app = express();

app.get("/ok", (req, res) => {
  Log("backend", "info", "handler", "Request to /ok successful");
  res.json({ status: "ok" });
});

app.get("/error", (req, res) => {
  Log("backend", "error", "db", "Critical database connection failure.");
  res.status(500).json({ error: "Something broke" });
});

app.listen(3000, () => console.log("Server running on port 3000"));
