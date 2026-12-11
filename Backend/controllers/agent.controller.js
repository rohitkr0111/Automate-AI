import Agent from "../models/agent.model.js";

export const createAgent = async (req, res) => {
    try {
        const userId = req.user._id?._id
        const { name, knowledgeBase, instructions, tools } = req.body;
        if(!name || !knowledgeBase || !instructions) {
            return res.status(400).json({ message: "Send all required fields" });
        }
        const agent = await Agent.create({
            userId,
            name,
            knowledgeBase,
            instructions,
            tools
        });
        res.status(201).json(agent);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getAllAgents = async (req, res) => {
    try {
        const userId = req.user._id?._id
        const agent = await Agent.find({
            userId
        });
        res.status(200).json(agents);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getAgentsById = async (req, res) => {
    try {
        const userId = req.user._id?._id
        const agentId = req.params.id;
        const agent = await Agent.findById(agentId);

        if (!agent) {
            return res.status(404).json({ message: "Agent not found" });
        }

        res.status(200).json(agent);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteAgent = async (req, res) => {
    try {
        const agentId = req.params.id;
        const agent = await Agent.findByIdAndDelete(agentId);

        res.status(200).json(agent);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};