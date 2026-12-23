const express = require("express");

const app = express();
const PORT = 3002;

app.get("/", (req, res) => {
  res.send("Service C berhasil berjalan!");
});

app.listen(PORT, () => {
  console.log(`Service C berjalan di port ${PORT}`);
});
