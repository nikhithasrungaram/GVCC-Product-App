import express from "express";
import sqlite3 from "sqlite3";

const router = express.Router();
const db = new sqlite3.Database("./database.db", (err) => {
  if (err) {
    console.error("Failed to connect to SQLite database:", err.message);
  } else {
    console.log("Connected to SQLite database");
  }
});

// GET /products?search=...&page=...
router.get("/", (req, res) => {
  const search = req.query.search ? req.query.search.trim() : "";
  const page = parseInt(req.query.page) || 1;
  const limit = 5;
  const offset = (page - 1) * limit;

  const sql = `
    SELECT * FROM products
    WHERE name LIKE ? COLLATE NOCASE
    LIMIT ? OFFSET ?
  `;

  const params = [`%${search}%`, limit, offset];

  db.all(sql, params, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });

    const countSql = `
      SELECT COUNT(*) as count
      FROM products
      WHERE name LIKE ? COLLATE NOCASE
    `;

    db.get(countSql, [`%${search}%`], (err, countRow) => {
      if (err) return res.status(500).json({ error: err.message });

      res.json({
        products: rows,
        page,
        totalPages: Math.ceil(countRow.count / limit),
        totalProducts: countRow.count,
      });
    });
  });
});

// GET product by ID
router.get("/:id", (req, res) => {
  const id = req.params.id;

  const sql = `SELECT * FROM products WHERE id = ?`;

  db.get(sql, [id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: "Product not found" });

    res.json(row);
  });
});

export default router;
