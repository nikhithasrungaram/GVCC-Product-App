import express from "express";
import cors from "cors";
import sqlite3 from "sqlite3";
import { open } from "sqlite";
import productsRoutes from "./routes/products.js";
import enquiriesRoutes from "./routes/enquiries.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Routes
app.use("/api/products", productsRoutes);
app.use("/api/enquiries", enquiriesRoutes);

app.use(cors());
app.use(express.json());

// Initialize DB and attach to app.locals
let db;
async function initDb() {
  db = await open({
    filename: "./db/database.db",
    driver: sqlite3.Database
  });
  app.locals.db = db;
  console.log("Connected to SQLite database");
}
await initDb();



// Simple health check
app.get("/api/health", (req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
