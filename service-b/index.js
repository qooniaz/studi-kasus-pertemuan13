const express = require("express");

const app = express();
const PORT = 3001;

app.get("/", (req, res) => {
  res.send("Service B berjalan menggunakan Express 5.0.0");
});

app.listen(PORT, () => {
  console.log(`Service B berjalan di port ${PORT}`);
});
