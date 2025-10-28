import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const app = express();

const ai = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);

const port = process.env.PORT || 3000;

//  Middleware
app.use(helmet());
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true,
  })
);
app.use(express.json({ limit: "10mb" }));

//  Rate limiter
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  message: "Too many requests from this IP, please try again later.",
});

app.use(limiter);

app.post("/api/explain-code", async (req, res) => {
  try {
    const { code, language } = req.body;

    if (!code || !language) {
      return res
        .status(400)
        .json({ error: "Both codeSnippet and language are required." });
    }

    //  Get model instance
    const model = ai.getGenerativeModel({ model: "gemini-2.5-flash" });


    //  Send proper prompt
    const prompt = `Explain the following ${language} code in simple terms with comments and step-by-step reasoning:\n\n${code}`;


    const result = await model.generateContent(prompt);

    //  Extract the response text properly
    const explanation = result.response.text();

    if (!explanation) {
      return res.status(500).json({ error: "Failed to generate explanation" });
    }

    res.status(200).json({
      explanation,
      language: language || "unknown",
    });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.listen(port, () => {
  console.log(` Server is running on port ${port}`);
});

export default app;
