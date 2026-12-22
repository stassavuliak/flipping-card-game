const db = require("./database/db");

const express = require("express");
const app = express();
const PORT = 3000;
app.get("/api/test", (req, res) => {
  res.json({
    Message: "Backend is working!",
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
