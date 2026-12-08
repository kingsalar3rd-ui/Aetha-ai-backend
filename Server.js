
import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.AIRFORCE_API_KEY;
const API_URL = "https://api.airforce/v1";

app.use(cors({
  origin: process.env.FRONTEND_ORIGIN || "*"
}));

app.use(express.json({ limit: "1mb" }));

app.get("/", (req, res) => {
  res.json({
    name: "Aetha AI Backend",
    status: "online"
  });
});

app.get("/api/models", async (req, res) => {
  if (!API_KEY) {
    return res.status(500).json({
      error: "API key not configured"
    });
  }

  try {
    const response = await fetch(`${API_URL}/models`, {
      headers: {
        Authorization: `Bearer ${API_KEY}`
      }
    });

    const data = await response.json();
    res.status(response.status).json(data);
  } catch {
    res.status(502).json({
      error: "Could not reach AI provider"
    });
  }
});

app.post("/api/chat", async (req, res) => {
  if (!API_KEY) {
    return res.status(500).json({
      error: "API key not configured"
    });
  }

  const { model, messages } = req.body;

  if (
    typeof model !== "string" ||
    !Array.isArray(messages) ||
    messages.length === 0 ||
    messages.length > 40 ||
    !messages.every(m =>
      m &&
      ["system", "user", "assistant"].includes(m.role) &&
      typeof m.content === "string"
    )
  ) {
    return res.status(400).json({
      error: "Invalid model or messages"
    });
  }

  try {
    const response = await fetch(
      `${API_URL}/chat/completions`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model,
          messages,
          max_tokens: 2048
        })
      }
    );

    const data = await response.json();
    res.status(response.status).json(data);
  } catch {
    res.status(502).json({
      error: "AI provider connection failed"
    });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Aetha backend running on port ${PORT}`);
});
