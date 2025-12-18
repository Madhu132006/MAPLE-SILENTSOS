const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

const LOG_FILE = "sos_logs.json";

// 🔔 Store last SOS for alert panel
let lastSOS = { alert: false };

// 📌 API to receive SOS
app.post("/sos", (req, res) => {
  const { location, latitude, longitude, contacts, time } = req.body;

  const sosEntry = {
    location: location || "Unknown",
    latitude: latitude || null,
    longitude: longitude || null,
    contacts: contacts || [],
    time: time || new Date().toLocaleString(),
    status: "SOS RECEIVED"
  };

  // Save SOS to file
  let logs = [];
  if (fs.existsSync(LOG_FILE)) {
    logs = JSON.parse(fs.readFileSync(LOG_FILE));
  }

  logs.push(sosEntry);
  fs.writeFileSync(LOG_FILE, JSON.stringify(logs, null, 2));

  // 🔴 Update live alert state
  lastSOS = {
    alert: true,
    ...sosEntry
  };

  console.log("🚨 SOS RECEIVED:", sosEntry);
  res.json({ message: "SOS stored successfully" });
});

// 🔊 API for receiver / alert panel
app.get("/last-sos", (req, res) => {
  res.json(lastSOS);
});

// 🔁 Optional reset endpoint (useful for demo)
app.post("/reset-sos", (req, res) => {
  lastSOS = { alert: false };
  console.log("🔁 SOS reset");
  res.json({ message: "SOS reset done" });
});

// 🧪 Test route
app.get("/", (req, res) => {
  res.send("SilentSOS Backend Running");
});

// 🚀 Start server
app.listen(3000, () => {
  console.log("✅ Backend running on port 3000");
});
