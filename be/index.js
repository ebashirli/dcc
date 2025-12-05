const express = require("express");
const path = require("path");
const cors = require("cors");
const app = express();

app.use(
  cors({
    origin: "http://127.0.0.1:8080", // FE URL
    methods: "GET",
    allowedHeaders: ["Content-Type"],
    credentials: true,
  })
);

app.get("/download/", (req, res) => {
  const filePath = path.resolve(
    "//DATA/DataServer/Teknik Ofis/Elvin Bashirli/Scan Folder/Xerox Scan_19112025151423.PDF"
  );

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", "inline; filename=report.pdf");

  res.sendFile(filePath);
});

app.listen(3000, () => console.log("Server running on port 3000"));
