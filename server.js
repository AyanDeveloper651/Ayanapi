const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

// HTML, CSS, JS serve karo
app.use(express.static(__dirname));

// Home
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// API
app.get("/api/lookup", (req, res) => {
  const number = req.query.number || "";

  res.json({
    success: true,
    number,
    country: "India",
    message: "API Working"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
