import express from "express";
import { User } from "../models/user.models.js"
import { ApiResponse } from "../utils/ApiResponse.js";
import { ApiError } from "../utils/ApiError.js";
import { verifyJWT } from "../middlewares/jwtAuth.js";


const router = express.Router()

router.post("/afr", verifyJWT , async (req, res) => {
    try {
        const { senderId } = req.body
        const receiverId = req.user._id
        //console.log(req.body)

        if (senderId == receiverId) {
            return res
                .json(new ApiError(400, "You cannot add yourself as friend"))
        }

        const sender = await User.findById(senderId)
        const receiver = await User.findById(receiverId)

        if (receiver.friends.includes(senderId)) {
            return res
                .json(new ApiError(400, "Already friends"))
        }
        else {
            receiver.friends.push(senderId)
            sender.friends.push(receiverId)

            receiver.friendsCount += 1
            sender.friendsCount += 1

            receiver.friendRequestsReceived.pull(senderId)
            sender.friendRequestsSent.pull(receiverId)

            await receiver.save()
            await sender.save()

            return res
                .status(200)
                .json(new ApiResponse(200,null,"New friend added succesfully"))
        }
    }
    catch {
        return res
            .status(500)
            .json(new ApiError(500, "Server caused an error !"))
    }
})

export default router