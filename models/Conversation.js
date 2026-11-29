import mongoose from "mongoose";

const conversationSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    botId: { type: String, required: true, index: true },
    title: { type: String, default: "New Chat", trim: true },
    isPinned: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model("Conversation", conversationSchema);