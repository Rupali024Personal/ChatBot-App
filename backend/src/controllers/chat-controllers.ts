import { NextFunction, Request, Response } from "express";
import User from "../models/User.js";
import { configureGemini, configureOpenAI } from "../config/openai-config.js";
import { ChatCompletionRequestMessage, OpenAIApi } from "openai";

const MAX_RETRIES = 2;

//limit the max retries to 2
async function generateWithRetry(
  ai: any,
  prompt: string,
  retries = 0,
): Promise<string> {
  try {
    // const result = await model.generateContent(prompt);

    // return result.response.text();
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-lite",
      contents: prompt,
    });
    return response.text;
  } catch (error: any) {
    const isRateLimit = error.message?.includes("429");

    if (isRateLimit && retries < MAX_RETRIES) {
      console.log(`Retry ${retries + 1}`);

      // exponential backoff
      await new Promise((resolve) => setTimeout(resolve, 2000 * (retries + 1)));

      return generateWithRetry(ai, prompt, retries + 1);
    }

    throw error;
  }
}

export const generateChatCompletion_Gemini_freeTier = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { message } = req.body;

    if (!message?.trim()) {
      return res.status(400).json({
        message: "Message required",
      });
    }

    const user = await User.findById(res.locals.jwtData.id);

    if (!user) {
      return res.status(401).json({
        message: "User not found",
      });
    }

    // Convert old chat history to prompt
    const previousChats = user.chats
      .filter((c) => c.role && c.content)
      .map((c) => `${c.role}: ${c.content}`)
      .join("\n");

    const prompt = `
      Previous conversation:

      ${previousChats}

      user: ${message}
   `;

    user.chats.push({
      role: "user",
      content: message,
    });

    const ai = configureGemini();

    // const model = genAI.getGenerativeModel({
    //   model: "gemini-2.5-flash-lite",
    // });

    // const result = await model.generateContent(prompt);

    // const response = result.response.text();
    const response = await generateWithRetry(ai, prompt);

    user.chats.push({
      role: "assistant",
      content: response,
    });

    await user.save();

    return res.status(200).json({
      chats: user.chats,
    });
  } catch (error: any) {
    console.error("GEMINI ERROR:", error);
    if (error.message?.includes("429")) {
      return res.status(429).json({
        message: "Gemini quota exceeded after 2 retries",
      });
    }

    return res.status(500).json({
      message: error.message,
    });
  }
};

export const sendChatsToUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const user = await User.findById(res.locals.jwtData.id);
    if (!user) {
      return res.status(401).send("User not registered or token malfunctioned");
    }
    if (user._id.toString() !== res.locals.jwtData.id) {
      return res.status(401).send("Permissions didn\'t match");
    }
    return res.status(200).json({ message: "OK", chats: user.chats });
  } catch (error: any) {
    console.error(error);
    return res.status(500).json({ message: "ERROR", cause: error.message });
  }
};

export const deleteChats = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const user = await User.findById(res.locals.jwtData.id);
    if (!user) {
      return res.status(401).send("User not registered or token malfunctioned");
    }
    if (user._id.toString() !== res.locals.jwtData.id) {
      return res.status(401).send("Permissions didn\'t match");
    }
    //@ts-ignore
    user.chats = [];
    await user.save();
    return res.status(200).json({ message: "OK" });
  } catch (error: any) {
    console.error(error);
    return res.status(500).json({ message: "ERROR", cause: error.message });
  }
};
