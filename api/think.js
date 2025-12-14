import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

export default async function handler(req, res) {
  // Allow only POST
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { topic, systemPrompt } = req.body;

    // Basic validation
    if (!topic || !systemPrompt) {
      return res.status(400).json({
        error: "Missing topic or systemPrompt"
      });
    }

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: topic }
      ],
      temperature: 0.7
    });

    const output = completion.choices[0].message.content;

    return res.status(200).json({ output });

  } catch (error) {
    console.error("AI error:", error);
    return res.status(500).json({
      error: "AI request failed",
      details: error.message
    });
  }
}
