import { HumanMessage } from "@langchain/core/messages";
import chatGraph from "../utils/chatGraph.js";

export const chat = async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ message: "Message is required" });
    }
    const threadId = (req.user._id).toString(); // Use the user's ID as the thread ID
    const data =await chatGraph.invoke({
        messages: [new HumanMessage(message)

        ]},
      {
        configurable: { thread_id: threadId },
      },
    );

    const lastMessage = data.messages[data.messages.length - 1].content

    return res.status(200).json({ message: lastMessage });
  } catch (error) {
    console.error("Chat request failed:", error);
    return res.status(500).json({ error: error.message });
  }
};
