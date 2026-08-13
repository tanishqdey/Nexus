import { Guild } from "../models/guild.models.js"
import { ApiError } from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { verifyJWT } from "../middlewares/jwtAuth.js"
import express from "express"

const router = express.Router()
router.post("/makeAdmins/:guildId",verifyJWT, async (req, res) => {
    try {
        const { admins } = req.body
        const { newAdmins } = req.body
        const { guildId } = req.params
        const userId = req.user._id

        if (!newAdmins || !guildId) {
            return res
                .status(404)
                .json(new ApiError(404, "both needed !"))
        }

        const guild = await Guild.findOne({_id : guildId , $or:[{creator : userId},{admins : userId}]})
        
        if(!guild){
            return res
                .status(403)
                .json(new ApiError(403,"You are neither admin nor creator of the guild ."))
        }
        else {
            const adminsList = [...admins,...newAdmins]
            await guild.updateOne({admins : adminsList})
            return res
                .status(200)
                .json(new ApiResponse(200,"New admins added successfully"))
        }
    }
    catch(error){
        console.log(`addMembers Error : ${error}`)
        return res
            .status(500)
            .json(new ApiError(500,`Server Error : ${error}`))
    }
})
export default router