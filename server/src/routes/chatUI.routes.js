import { Message } from "../models/messages.models.js";
import express from "express"
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { verifyJWT } from "../middlewares/jwtAuth.js";
import mongoose from "mongoose";

const router = express.Router()

router.get("/conversations/:userId", verifyJWT, async (req, res) => {
    try {
        const userId = new mongoose.Types.ObjectId(req.user._id);

        const conversations = await Message.aggregate([
            {
                $match: {
                    $or: [
                        { sender: userId },
                        { receiver: userId }
                    ]
                }
            },
            { $sort: { createdAt: -1 } }, // newest first

            {
                $group: {
                    _id: {
                        $cond: [
                            { $eq: ["$sender", userId] },
                            "$receiver",
                            "$sender"
                        ]
                    },
                    lastMessage: { $first: "$message" },
                    lastTime: { $first: "$createdAt" },
                    lastSender: { $first: "$sender" }
                }
            },

            {
                $lookup: {
                    from: "users",              // collection name in MongoDB
                    localField: "_id",
                    foreignField: "_id",
                    as: "userInfo"
                }
            },

            { $unwind: "$userInfo" },

            {
                $project: {
                    _id: 1,
                    lastMessage: 1,
                    lastTime: 1,
                    userName: "$userInfo.userName",
                    fullName: "$userInfo.fullName",
                    avatar: "$userInfo.avatar.url",
                    lastSender:1
                }
            },

            { $sort: { lastTime: -1 } } // sort conversations by newest
        ]);

        return res
            .status(200)
            .json(new ApiResponse(200, conversations,"ConvoData sent"));
    } catch (err) {
        console.log(`ChatUI Error : ${err}`);
        return res
            .status(500)
            .json(new ApiError(500, "Failed to fetch conversations"));
    }
});


export default router