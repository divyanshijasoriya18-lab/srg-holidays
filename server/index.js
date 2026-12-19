import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import crypto from "node:crypto";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:5173";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, "data");

app.use(cors({ origin: CLIENT_ORIGIN.split(",").map(x => x.trim()) }));
app.use(express.json({ limit: "1mb" }));

async function ensureFile(name) {
  await fs.mkdir(dataDir, { recursive: true });
  const file = path.join(dataDir, name);
  try { await fs.access(file); } catch { await fs.writeFile(file, "[]", "utf8"); }
  return file;
}
async function readRows(name) {
  const file = await ensureFile(name);
  return JSON.parse(await fs.readFile(file, "utf8"));
}
async function addRow(name, row) {
  const rows = await readRows(name);
  rows.unshift(row);
  await fs.writeFile(path.join(dataDir, name), JSON.stringify(rows, null, 2), "utf8");
}

const clean = value => typeof value === "string" ? value.trim() : "";
app.get("/api/health", (_req, res) => res.json({ ok: true, service: "SRG Holidays API" }));

app.post("/api/bookings", async (req, res, next) => {
  try {
    const b = req.body || {};
    const required = ["name", "phone", "pickup", "drop", "date", "time", "cabType"];
    const missing = required.filter(k => !clean(b[k]));
    if (missing.length) return res.status(400).json({ message: `Please fill: ${missing.join(", ")}` });
    if (!/^[6-9]\d{9}$/.test(clean(b.phone))) {
      return res.status(400).json({ message: "Enter a valid 10-digit Indian mobile number." });
    }
    const booking = {
      id: crypto.randomUUID(),
      name: clean(b.name), phone: clean(b.phone), email: clean(b.email),
      pickup: clean(b.pickup), drop: clean(b.drop), date: clean(b.date),
      time: clean(b.time), cabType: clean(b.cabType),
      passengers: Math.min(12, Math.max(1, Number(b.passengers) || 1)),
      tripType: clean(b.tripType) || "One Way",
      notes: clean(b.notes), status: "New",
      createdAt: new Date().toISOString()
    };
    await addRow("bookings.json", booking);
    res.status(201).json({ message: "Your cab request has been received! Our team will contact you shortly.", bookingId: booking.id });
  } catch (err) { next(err); }
});

app.get("/api/bookings", async (_req, res, next) => {
  try { res.json(await readRows("bookings.json")); } catch (err) { next(err); }
});

app.post("/api/contact", async (req, res, next) => {
  try {
    const c = req.body || {};
    if (!clean(c.name) || !clean(c.phone) || !clean(c.message)) {
      return res.status(400).json({ message: "Name, phone and message are required." });
    }
    if (!/^[6-9]\d{9}$/.test(clean(c.phone))) {
      return res.status(400).json({ message: "Enter a valid 10-digit Indian mobile number." });
    }
    await addRow("contacts.json", {
      id: crypto.randomUUID(), name: clean(c.name), phone: clean(c.phone),
      email: clean(c.email), message: clean(c.message), createdAt: new Date().toISOString()
    });
    res.status(201).json({ message: "Thanks for contacting SRG Holidays. We’ll get back to you soon." });
  } catch (err) { next(err); }
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: "Something went wrong on the server. Please try again." });
});

app.listen(PORT, () => console.log(`SRG Holidays API running at http://localhost:${PORT}`));
