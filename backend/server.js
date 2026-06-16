const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let leaves = [];

app.get("/api/leaves", (req, res) => {
  res.json(leaves);
});

app.post("/api/leaves", (req, res) => {
  const leave = {
    id: Date.now(),
    ...req.body,
    status: "Pending"
  };

  leaves.push(leave);

  res.json(leave);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});