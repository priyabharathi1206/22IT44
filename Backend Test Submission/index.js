const express = require("express");
// const mongoose = require("mongoose");
const urlRoutes = require("./routes/urlroutes");
const loggingMiddleware = require("./middleware/logging");
const dotenv=require('dotenv');
const connectdb=require('./config/db');
dotenv.config(); 
connectdb();

const app = express();
app.use(express.json());

// Custom logging middleware
app.use(loggingMiddleware);

// Routes
app.use("/shorturls", urlRoutes);


const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
