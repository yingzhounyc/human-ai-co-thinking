import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize OpenAI client
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// API endpoint
app.post("/api/think", async (req, res) => {
  try {
    const { topic, systemPrompt } = req.body;

    // Basic validation
    if (!topic || !systemPrompt) {
      return res.status(400).json({
        error: "Missing topic or systemPrompt",
      });
    }

    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({
        error: "OPENAI_API_KEY is not configured",
      });
    }

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: topic },
      ],
      temperature: 0.7,
    });

    const output = completion.choices[0].message.content;

    return res.status(200).json({ output });
  } catch (error) {
    console.error("AI error:", error);
    return res.status(500).json({
      error: "AI request failed",
      details: error.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
