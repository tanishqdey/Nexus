import { Message } from "../models/messages.models.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import express from "express"
import { verifyJWT } from "../middlewares/jwtAuth.js";
import { Guild } from "../models/guild.models.js";


const router = express.Router()

router.get("/group_msg/:guildId", verifyJWT , async (req, res) => {
    try {
        const { guildId } = req.params
        const userId = req.user._id

        const guild = await Guild.findOne({_id : guildId , members : userId})

        if(!guild){
            return res
                .status(403)
                .json(new ApiError(403,"You are not a member of this guild ."))
        }

        const messages = await Message.find({
            guild : guildId
        }).sort({ createdAt: 1 }).populate("sender", "userName avatar.url")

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