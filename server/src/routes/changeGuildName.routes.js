import { Guild } from "../models/guild.models.js"
import { ApiError } from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { verifyJWT } from "../middlewares/jwtAuth.js"
import express from "express"

const router = express.Router()
router.post("/guildName/:guildId",verifyJWT,async(req,res)=>{
    try{
        const {guildId} = req.body
        const {newGN} = req.body

        const guild = await Guild.findByIdAndUpdate(guildId,{guildName : newGN})

        if(!guild){
            return res
                .status(404)
                .json(new ApiError(404,"Guild not found"))
        }

        return res
            .status(200)
            .json(new ApiResponse(200,"GuildName changed successfully"))
    }
    catch(error){
        console.log(`changeGuildName Error : ${error}`)
        return res
            .status(500)
            .json(new ApiError(500,`Server Error : ${error}`))
    }
})
export default router