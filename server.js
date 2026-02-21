import express from "express";
import cors from "cors";
import fetch from "node-fetch";
import path from "path";

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// 🔴 PUT YOUR GROQ API KEY HERE
const GROQ_API_KEY = "YOUR_GROQ_API_KEY";

// API route
app.post("/api/recommend", async (req, res) => {
    const { gender, style, occasion, color } = req.body;

    const prompt = `
You are a professional fashion stylist.

Suggest a complete outfit based on:
Gender: ${gender}
Style: ${style}
Occasion: ${occasion}
Preferred Color: ${color}

Give answer in this format:

Top Wear:
Bottom Wear:
Footwear:
Accessories:
Styling Tips:
`;

    try {
        const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${GROQ_API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: "llama3-8b-8192",
                messages: [{ role: "user", content: prompt }]
            })
        });

        const data = await response.json();

        if (!data.choices) {
            return res.status(500).json({ error: "API Error", details: data });
        }

        res.json({ result: data.choices[0].message.content });

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Server Error" });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});