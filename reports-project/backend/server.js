// server.js
const express = require("express");
const path = require("path");
const cors = require("cors");
const fs = require("fs");
const multer = require("multer");

const app = express();
const API_PORT = 5000;
const uploadDir = path.join(__dirname, "uploads");

// Ensure uploads folder exists
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

// Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

// Serve static PDFs
app.use("/uploads", express.static(uploadDir));

// Simple logger for requests (helps debugging)
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} → ${req.method} ${req.url}`);
  next();
});

// GET /api/reports  -> list files
app.get("/api/reports", (req, res) => {
  fs.readdir(uploadDir, (err, files) => {
    if (err) {
      console.error("Read uploads error:", err);
      return res.status(500).json({ error: "Failed to read uploads folder" });
    }
    const reports = files
      .filter((f) => f.toLowerCase().endsWith(".pdf"))
      .map((file) => ({ name: file, url: `/uploads/${file}` }));
    res.json(reports);
  });
});

// POST /api/upload  -> upload file (field name 'file')
app.post("/api/upload", upload.single("file"), (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });
    console.log("Uploaded:", req.file.filename);
    return res.json({ message: "Uploaded", file: `/uploads/${req.file.filename}` });
  } catch (err) {
    console.error("Upload error:", err);
    return res.status(500).json({ error: "Upload failed" });
  }
});

// DELETE /api/reports/:filename  -> delete file (filename should be URI encoded)
app.delete("/api/reports/:filename", (req, res) => {
  try {
    // decode URI component (client should send encoded filename)
    const filename = decodeURIComponent(req.params.filename);
    const filePath = path.join(uploadDir, filename);

    fs.unlink(filePath, (err) => {
      if (err) {
        console.error("Delete error:", err);
        return res.status(500).json({ error: "Delete failed or file not found" });
      }
      console.log("Deleted:", filename);
      res.json({ message: "Deleted" });
    });
  } catch (err) {
    console.error("Delete handler error:", err);
    res.status(500).json({ error: "Delete failed" });
  }
});

app.get("/", (req, res) => res.send("Reports backend running"));

app.listen(API_PORT, () => console.log(`✅ Backend: http://localhost:${API_PORT}`));
