import { Message } from "../models/messages.models.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import express from "express"
import { verifyJWT } from "../middlewares/jwtAuth.js";


const router = express.Router()

router.get("/messages/:chatReceiver", verifyJWT , async (req, res) => {
    try {
        const otherId = req.params.chatReceiver
        const myId = req.user._id

        const messages = await Message.find({
            $or: [
                { sender: myId, receiver: otherId },
                { sender: otherId, receiver: myId }]
        }).sort({ createdAt: 1 })

        if (messages.length == 0) {
            return res
                .status(200)
                .json(new ApiResponse(200,[], "Messages not found"))
        }
        else {
            return res
                .status(200)
                .json(new ApiResponse(200, messages,"messages found"))
        }
    }
    catch(error){
        console.log("fetchMessages error : ",error)
        return res
            .status(500)
            .json(new ApiError(500,"Server error while fetching messages"))

    }
})

export default router