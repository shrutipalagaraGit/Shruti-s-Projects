const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/xyz", (req, res) => {
  let heroNames = [
    "Mahesh Babu",
    "Prabhas",
    "Ram Charan",
    "Jr NTR",
    "Allu Arjun",
  ];

  res.json(heroNames);
});

app.listen(2510, () => {
  console.log("Server running on port 2510");
});
