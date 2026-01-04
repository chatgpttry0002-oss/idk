import express from "express";
import fetch from "node-fetch";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.static("public"));

/*
  👇👇👇
  YAHAN luluvid ka DIRECT video link daalna
*/
const VIDEO_URL = "https://luluvid.com/e/24aafkf8kfvs";

app.get("/stream", async (req, res) => {
  try {
    const range = req.headers.range;
    const response = await fetch(VIDEO_URL, {
      headers: range ? { Range: range } : {}
    });

    res.setHeader("Content-Type", "video/mp4");
    res.setHeader("Accept-Ranges", "bytes");

    if (range) {
      res.status(206);
    }

    response.body.pipe(res);
  } catch (err) {
    res.status(500).send("Video stream error");
  }
});

app.listen(3000, () => {
  console.log("🔥 Server running at http://localhost:3000");
});
