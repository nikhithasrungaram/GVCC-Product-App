import express from "express";
const router = express.Router();

// POST /api/enquiries
router.post("/", async (req, res) => {
  const db = req.app.locals.db;
  const { product_id, name, email, phone, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "name, email and message are required" });
  }

  try {
    await db.run(
      `INSERT INTO enquiries (product_id, name, email, phone, message) VALUES (?, ?, ?, ?, ?)`,
      [product_id || null, name, email, phone || null, message]
    );
    res.status(201).json({ message: "Enquiry submitted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// GET /api/enquiries (admin)
router.get("/", async (req, res) => {
  const db = req.app.locals.db;
  try {
    const enquiries = await db.all(
      `SELECT e.id, e.name, e.email, e.phone, e.message, e.product_id, e.created_at,
             p.name as product_name
       FROM enquiries e
       LEFT JOIN products p ON e.product_id = p.id
       ORDER BY e.created_at DESC`
    );
    res.json({ enquiries });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
