import express from "express";
import multer from "multer";
import { extractText } from "../services/ocr.js";
import { analyzeText } from "../services/ai.js";
import { applyRules } from "../services/rules.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const filePath = req.file.path;

    // 1. OCR
    const text = await extractText(filePath);

    // 2. AI Analysis
    const aiResult = await analyzeText(text);

    // 3. Apply ASC Rules
    const result = applyRules(text, aiResult);

    res.json({
      extractedText: text,
      ...result
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Processing failed" });
  }
});

export default router;