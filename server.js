/******************************************************************************

***
* ITE5315 – Project
* I declare that this assignment is my own work in accordance with Humber Academic Policy.
* No part of this assignment has been copied manually or electronically from any other source
* (including web sites) or distributed to other students.
*
* Group member Name:Yash M Patel 
* Student IDs: N01675459

* Group member Name:Deep V Parikh 
* Student IDs: n01675693
* Date:07/08/2025
*
*final project
******************************************************************************/

import express from "express";
import cors from "cors";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

import { initialize } from "./db.js";
import restaurantRoutes from "./routes/restaurants.js";
import authRoutes from "./routes/auth.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 8080;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

// View engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Home + Form UI
app.get("/", (req, res) => res.render("form"));
app.get("/search", (req, res) => res.render("form"));

// JS front-end (extra credit)
app.get("/browse", (req, res) => res.render("browse"));

app.post("/search", (req, res) => {
  const { page, perPage, borough } = req.body;
  const qs = new URLSearchParams({ page, perPage, borough }).toString();
  res.redirect(`/results?${qs}`);
});
app.get("/results", async (req, res, next) => {
  try {
    const base = `${req.protocol}://${req.get("host")}/api/restaurants`;
    const url = `${base}?${new URLSearchParams(req.query).toString()}`;
    const data = await (await fetch(url)).json();
    res.render("results", { data, query: req.query });
  } catch (e) { next(e); }
});

// API routes
app.use("/api/restaurants", restaurantRoutes);
app.use("/auth", authRoutes);

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  if (res.headersSent) return next(err);
  res.status(500).json({ message: "Server error" });
});

// Initialize DB, then start server
initialize(process.env.MONGO_URI, process.env.MONGO_DBNAME)
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("Failed to connect to MongoDB:", err.message);
    process.exit(1);
  });
