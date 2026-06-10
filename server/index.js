import dotenv from "dotenv";
dotenv.config({ path: "./.env" });

import express from "express";
import cors from "cors";
import analyzeRoute from "./routes/analyze.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "OK" });
});

app.use("/analyze", analyzeRoute);

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});