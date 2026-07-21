

import express from "express";
import { summarizeVideo } from "./summarizer.js";

const app = express();
app.use(express.json());              
app.use(express.static("public"));  

app.post("/summarize", async (req, res) => {
  try {
    const { url } = req.body;
    const summary = await summarizeVideo(url);
    res.json({ summary });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Running at http://localhost:${PORT}`);
});
