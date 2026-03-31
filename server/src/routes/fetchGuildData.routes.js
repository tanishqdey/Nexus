import { Guild } from "../models/guild.models.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import express from "express"

const router = express.Router()
router.get("/guildData/:guildId", async (req, res) => {
    try {
        const { guildId } = req.params

        const guildData = await Guild.findById(guildId).select("guildLogo.url guildName members creator admins").populate([
            { path: "members", select: "userName avatar.url" },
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