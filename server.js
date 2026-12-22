const db = require("./database/db");
const path = require("path");
const express = require("express");
const app = express();
const PORT = 3000;
app.use(express.static(path.join(__dirname, "public")));
app.get("/api/test", (req, res) => {
  res.json({
    Message: "Backend is working!",
  });
});

app.get("/api/cards", async (req, res) => {
  try {
    const cards = await db("cards").select("*");
    res.json(cards);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to retrieve cards",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
