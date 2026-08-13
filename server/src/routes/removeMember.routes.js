import { Guild } from "../models/guild.models.js"
import { ApiError } from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { verifyJWT } from "../middlewares/jwtAuth.js"
import express from "express"

const router = express.Router()
router.post("/guildMember/:guildId",verifyJWT,async(req,res)=>{
    try{
        const {guildId} = req.params
        const {id} = req.body
        const userId = req.user._id

        const guild = await Guild.findOne({_id : guildId , $or:[{creator : userId},{admins : userId}]})
        
        if(!guild){
            return res
                .status(403)
                .json(new ApiError(403,"You are neither admin nor creator of the guild ."))
        }
        else{
            guild.members.pull(id)
            await guild.save()

            return res
                .status(200)
                .json(new ApiResponse(200,"Member removed successfully"))
        }
    }
    catch(error){
        console.log(`changeGuildName Error : ${error}`)
        return res
            .status(500)
            .json(new ApiError(500,`Server Error : ${error}`))
    }
})
export default router