import { Guild } from "../models/guild.models.js"
import { ApiError } from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { verifyJWT } from "../middlewares/jwtAuth.js"
import express from "express"

const router = express.Router()
router.post("/leaveGuild/:guildId",verifyJWT,async(req,res)=>{
    try{
        const {guildId} = req.body
        const myId = req.user._id

        const guild = await Guild.findOne({_id : guildId , members : myId})

        if(!guild){
            return res
                .status(404)
                .json(new ApiError(404,"Guild not found"))
        }
        else{
            guild.members.pull(myId)
            await guild.save()

            return res
                .status(200)
                .json(new ApiResponse(200,"Successfully left group"))
        }
    }
    catch(error){
        console.log(`leaveGuild Error : ${error}`)
        return res
            .status(500)
            .json(new ApiError(500,`Server Error : ${error}`))
    }
})
export default router