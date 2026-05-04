import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { InferenceClient } from "@huggingface/inference";

const SYSTEM_PROMPT = `
You are an assistant that receives a list of ingredients that a user has and suggests a recipe they could make with some or all of those ingredients. You don't need to use every ingredient they mention in your recipe. The recipe can include additional ingredients they didn't mention, but try not to include too many extra ingredients. Format your response in markdown to make it easier to render to a web page
`

dotenv.config();

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

const hf = new InferenceClient(process.env.VITE_HF_ACCESS_TOKEN );

app.post("/api/chat", async (req, res) => {
  try {
    const prompt = req.body.prompt;

    if (!prompt) {
      return res.status(400).json({
        error: "Missing prompt",
      });
    }

    const response = await hf.chatCompletion({
      model: "meta-llama/Llama-3.1-8B-Instruct",
      messages: [
        { role: "system", content: SYSTEM_PROMPT},
        {
          role: "user",
          content: prompt,
        },
      ],
      max_tokens: 200,
    });

    res.json({
      answer: response.choices[0].message.content,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Something went wrong when calling Hugging Face",
    });
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});