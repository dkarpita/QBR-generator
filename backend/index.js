import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const N8N_WEBHOOK_URL = "http://localhost:5678/webhook/generate-qbr";

app.post("/api/generate-qbr", async (req, res) => {
  try {
    const { account_id } = req.body;

    if (!account_id) {
      return res.status(400).json({ error: "account_id is required" });
    }

    await fetch(N8N_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ account_id }),
    });

    res.json({ status: "QBR generation triggered" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to trigger QBR" });
  }
});

app.listen(4000, () => {
  console.log("Backend running on http://localhost:4000");
});
