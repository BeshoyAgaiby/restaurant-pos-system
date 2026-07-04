import OpenAI from "openai";
import { AppError } from "../../utilities/AppError.js";

const openai = new OpenAI({
    apiKey: process.env.GROQ_API_KEY,
    baseURL: "https://api.groq.com/openai/v1",
});

export const chat = async (req, res, next) => {
  try {

        const { message } = req.body;

        const response = await openai.chat.completions.create({
            model: "llama-3.3-70b-versatile",
            messages: [
                {
                    role: "system",
                    content:
                        "You are an AI assistant for a restaurant POS system. Answer in Arabic unless the user asks otherwise.",
                },
                {
                    role: "user",
                    content: message,
                },
            ],
        });

        res.status(200).json({message:"success", reply: response.choices[0].message.content});

    } catch (err) {
        next(err);
    }
};