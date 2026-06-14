const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // allows JSON body parsing

// Test route (fixes "Cannot GET /")
app.get("/", (req, res) => {
  res.send("Backend is working 🚀");
});

// Example API route
app.get("/api", (req, res) => {
  res.json({
    message: "API is working fine ✅",
    status: "success",
  });
});

// Sample POST route
app.post("/api/data", (req, res) => {
  const data = req.body;

  res.json({
    message: "Data received successfully",
    yourData: data,
  });
});

// Server start
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});