const express = require("express");
const app = express();

app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("Pet Adoption Backend is Running");
});

// 🐶 Pets route
app.get("/api/pets", (req, res) => {
  res.json([
    { id: 1, name: "Buddy", type: "Dog" },
    { id: 2, name: "Mittens", type: "Cat" }
  ]);
});

// Server start
const PORT = 5000;

app.listen(PORT, () => {
  console.log("Server running on port 5000");
});