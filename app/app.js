require("dotenv").config();
const express = require("express");
const path = require("path");
const routes = require("./routes");
const db = require('./config/database');

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// View engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "view"));

// Routes
app.use("/", routes);

// Start server
const PORT = process.env.APP_PORT || 2583;
app.listen(PORT, () => {
  console.log("=================================");
  console.log("🚀 Aplikasi Catering Berjalan");
  console.log("👥 Group   :", process.env.GROUP_NAME);
  console.log("🌐 Port    :", PORT);
  console.log("=================================");
});
