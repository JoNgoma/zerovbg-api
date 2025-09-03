import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import path from "path";
import { GPT4All } from "gpt4all";

const app = express();
app.use(cors());
app.use(bodyParser.json());

const MODEL_PATH = path.join(process.cwd(), "models/gpt4all-lora-quantized.bin");

const gpt = new GPT4All({
  model: MODEL_PATH,
});

// Endpoint pour le chat
app.post("/api/chat", async (req, res) => {
  const { message } = req.body;
  if (!message) return res.status(400).json({ error: "Message manquant" });

  try {
    const response = await gpt.generate({
      prompt: message,
      max_tokens: 200,
      temperature: 0.7,
    });
    res.json({ reply: response });
  } catch (err) {
    console.error(err);
    res.status(500).json({ reply: "⚠️ Erreur du serveur GPT4All." });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend GPT4All lancé sur :${PORT}`));
