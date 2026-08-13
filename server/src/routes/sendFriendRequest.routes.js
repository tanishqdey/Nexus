import express from "express";
import { User } from "../models/user.models.js"
import { ApiResponse } from "../utils/ApiResponse.js";
import { ApiError } from "../utils/ApiError.js";
import { verifyJWT } from "../middlewares/jwtAuth.js";


const router = express.Router()

router.post("/friendRequestSend", verifyJWT , async (req, res) => {
    try {
        const { receiverId } = req.body
        const senderId = req.user._id
        //console.log(req.body)

        if (senderId == receiverId) {
            return res
                .json(new ApiError(400, "You cannot send friend-request to yourself"))
        }

        const sender = await User.findById(senderId)
        const receiver = await User.findById(receiverId)

        //already friends 
        if (sender.friends.includes(receiverId)) {
            return res
                .json(new ApiError(400, "User is already your friend"))
        }
        //already friend request sent
        else if (sender.friendRequestsSent.includes(receiverId)) {
            return res
                .json(new ApiError(400, "friend request already sent"))
        }
        else {
            sender.friendRequestsSent.push(receiverId)
            receiver.friendRequestsReceived.push(senderId)

            await sender.save()
            await receiver.save()

            return res
                .status(201)
                .json(new ApiResponse(201, "Friend request sent"))
        }
    }
    catch {
        return res
            .status(500)
            .json(new ApiError(500, "Server caused an error !"))
    }

})

export default router