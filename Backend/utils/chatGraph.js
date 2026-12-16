import { ChatGroq } from "@langchain/groq"
import {MessagesAnnotation, StateGraph} from "@langchain/langgraph"
import { MongoClient } from "mongodb";
import { MongoDBSaver } from "@langchain/langgraph-checkpoint-mongodb";
import dotenv from "dotenv";
dotenv.config();
const llm = new ChatGroq({
    model: "openai/gpt-oss-120b",
    temperature: 0,
    maxTokens: undefined,
    maxRetries: 2,
    // other params...
})

const mongoUri = process.env.MONGO_URI;

if (!mongoUri) {
    throw new Error("MONGO_URI is required to initialize the MongoDB checkpointer.");
}

const client = new MongoClient(mongoUri);
const checkpointer = new MongoDBSaver({ client, dbName: "langgraph" });

const chatNode = async (state) => {
    const response = await llm.invoke(state.messages)
    return {
        messages: [response]
    }
}

const workflow = new StateGraph(MessagesAnnotation)
.addNode("chatNode", chatNode)
.addEdge("__start__", "chatNode")
.addEdge("chatNode", "__end__")

const chatGraph = workflow.compile({ checkpointer })

export default chatGraph
