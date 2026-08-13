import { Guild } from "../models/guild.models.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { verifyJWT } from "../middlewares/jwtAuth.js";
import express from "express"

const router = express.Router()
router.get("/guildData/:guildId", verifyJWT , async (req, res) => {
    try {
        const { guildId } = req.params

        const userId = req.user._id

        // It will find guildData only if userId is a memeber of that guild 
        const guildData = await Guild.findById({_id : guildId , members : userId}).select("guildLogo.url guildName members creator admins").populate([
            { path: "members", select: "_id userName avatar.url" },
            { path: "creator", select: "userName" }
        ])


        if(!guildData){
            return res
                .status(404)
                .json(new ApiError(404,"guildData not found"))
        }

        return res
            .status(200)
            .json(new ApiResponse(200,guildData,"guildData found successfully"))

    }
    catch(error){
        console.log(`fetchGuildData error : ${error}`)
        return res
            .status(500)
            .json(new ApiError(500,`Server error : ${error}`))
    }
})

export default router