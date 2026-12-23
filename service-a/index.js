const express = require("express");

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send("Service A berjalan menggunakan Express 4.18.2");
});

app.listen(PORT, () => {
  console.log(`Service A berjalan di port ${PORT}`);
});
