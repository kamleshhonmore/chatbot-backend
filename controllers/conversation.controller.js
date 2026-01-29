import Bot from "../models/bot.model.js";
import User from "../models/user.model.js";

export const getAllConversations = async(req, res) => {
    try {
        // Get all user messages and bot responses
        const userMessages = await User.find().sort({ timestamp: 1 });
        const botMessages = await Bot.find().sort({ timestamp: 1 });
        
        // Combine and sort by timestamp
        const allMessages = [
            ...userMessages.map(msg => ({
                sender: msg.sender,
                text: msg.text,
                timestamp: msg.timestamp,
                id: msg._id
            })),
            ...botMessages.map(msg => ({
                sender: 'bot',
                text: msg.text,
                timestamp: msg.timestamp,
                id: msg._id
            }))
        ].sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));

        return res.status(200).json({
            success: true,
            count: allMessages.length,
            conversations: allMessages
        });
    } catch (error) {
        console.log("Error in getAllConversations:", error);
        return res.status(500).json({
            error: "Internal Server Error"
        });
    }
};

export const getConversationStats = async(req, res) => {
    try {
        const userCount = await User.countDocuments();
        const botCount = await Bot.countDocuments();
        
        return res.status(200).json({
            success: true,
            stats: {
                totalUserMessages: userCount,
                totalBotMessages: botCount,
                totalMessages: userCount + botCount
            }
        });
    } catch (error) {
        console.log("Error in getConversationStats:", error);
        return res.status(500).json({
            error: "Internal Server Error"
        });
    }
};

export const clearAllConversations = async(req, res) => {
    try {
        await User.deleteMany({});
        await Bot.deleteMany({});
        
        return res.status(200).json({
            success: true,
            message: "All conversations cleared successfully"
        });
    } catch (error) {
        console.log("Error in clearAllConversations:", error);
        return res.status(500).json({
            error: "Internal Server Error"
        });
    }
};
