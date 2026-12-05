import express from "express";
import { GoogleGenAI } from "@google/genai";
import { BOTS, BOT_LIST } from "../config/bots.js";
import Conversation from "../models/Conversation.js";
import Message from "../models/Message.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

router.get("/bots", (req, res) => {
  res.json(BOT_LIST);
});

router.post("/conversations", protect, async (req, res) => {
  try {
    const { botId, title } = req.body;
    if (!BOTS[botId]) {
      return res.status(400).json({ message: "Invalid bot selected" });
    }

    const conversation = await Conversation.create({
      userId: req.userId,
      botId,
      title: title?.trim() || `New ${BOTS[botId].name} Chat`
    });

    res.status(201).json(conversation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/conversations", protect, async (req, res) => {
  try {
    const filter = { userId: req.userId };
    if (req.query.botId) filter.botId = req.query.botId;

    const conversations = await Conversation.find(filter).sort({
      isPinned: -1,
      updatedAt: -1
    });

    res.json(conversations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.patch("/conversations/:id/pin", protect, async (req, res) => {
  try {
    const convo = await Conversation.findOne({ _id: req.params.id, userId: req.userId });
    if (!convo) return res.status(404).json({ message: "Conversation not found" });

    convo.isPinned = !convo.isPinned;
    await convo.save();
    res.json(convo);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.delete("/conversations/:id", protect, async (req, res) => {
  try {
    const convo = await Conversation.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!convo) return res.status(404).json({ message: "Conversation not found" });

    await Message.deleteMany({ conversationId: convo._id });
    res.json({ message: "Conversation deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/conversations/:id/messages", protect, async (req, res) => {
  try {
    const convo = await Conversation.findOne({ _id: req.params.id, userId: req.userId });
    if (!convo) return res.status(404).json({ message: "Conversation not found" });

    const messages = await Message.find({ conversationId: convo._id }).sort({ createdAt: 1 });
    res.json({ conversation: convo, messages });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/conversations/:id/stream", protect, async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt || !prompt.trim()) {
      return res.status(400).json({ message: "Prompt is required" });
    }

    const convo = await Conversation.findOne({ _id: req.params.id, userId: req.userId });
    if (!convo) return res.status(404).json({ message: "Conversation not found" });

    const bot = BOTS[convo.botId];
    if (!bot) return res.status(400).json({ message: "Bot configuration not found" });

    await Message.create({
      conversationId: convo._id,
      role: "user",
      content: prompt.trim()
    });

    if (convo.title === `New ${bot.name} Chat` || convo.title === "New Chat") {
      convo.title = prompt.trim().slice(0, 42);
    }

    const historyDocs = await Message.find({ conversationId: convo._id })
      .sort({ createdAt: -1 })
      .limit(12);
    historyDocs.reverse();

    const contents = historyDocs.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }]
    }));

    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    let fullReply = "";

    const stream = await ai.models.generateContentStream({
      model: "gemini-3.5-flash-lite",
      contents,
      config: {
        systemInstruction: bot.systemPrompt
      }
    });

    for await (const chunk of stream) {
      const text = chunk.text || "";
      if (text) {
        fullReply += text;
        res.write(`data: ${JSON.stringify({ token: text })}\n\n`);
      }
    }

    await Message.create({
      conversationId: convo._id,
      role: "assistant",
      content: fullReply || "Please ask your question again."
    });
    convo.updatedAt = new Date();
    await convo.save();

    res.write(`data: ${JSON.stringify({ done: true, title: convo.title })}\n\n`);
    res.end();
  } catch (error) {
    console.error("Stream error:", error);
    if (!res.headersSent) {
      return res.status(500).json({ message: "Failed to stream AI response" });
    }
    res.write(`data: ${JSON.stringify({ error: "Streaming failed" })}\n\n`);
    res.end();
  }
});

export default router;