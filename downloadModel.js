import fs from "fs";
import fetch from "node-fetch";
import path from "path";

const MODEL_DIR = path.join(process.cwd(), "models");
const MODEL_PATH = path.join(MODEL_DIR, "gpt4all-lora-quantized.bin");
const MODEL_URL = "https://gpt4all.io/models/gpt4all-lora-quantized.bin"; // exemple URL

if (!fs.existsSync(MODEL_DIR)) fs.mkdirSync(MODEL_DIR);

async function downloadModel() {
  if (fs.existsSync(MODEL_PATH)) {
    console.log("Modèle déjà présent.");
    return;
  }
  console.log("Téléchargement du modèle GPT4All...");
  const res = await fetch(MODEL_URL);
  const fileStream = fs.createWriteStream(MODEL_PATH);
  await new Promise((resolve, reject) => {
    res.body.pipe(fileStream);
    res.body.on("error", reject);
    fileStream.on("finish", resolve);
  });
  console.log("Téléchargement terminé !");
}

downloadModel();
