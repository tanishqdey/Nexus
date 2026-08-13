import { ApiError } from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { verifyJWT } from "../middlewares/jwtAuth.js"
import { upload } from "../middlewares/multer.js"
import { updateGuildLogo } from "../controllers/updateGuildLogo.controllers.js"
import express from "express"
import { Guild } from "../models/guild.models.js"

const router = express.Router()
router.post("/guildLogo/:guildId",verifyJWT,upload.single("newGuildLogo"),async(req,res)=>{
    try{
        const {guildId} = req.params
        const userId = req.user._id

        if(!guildId){
            return res
                .status(404)
                .json(new ApiError(404,"GuildId not found"))
        }

        const guild = await Guild.findOne({_id : guildId , $or:[{creator : userId},{admins : userId}]})
        
        if(!guild){
            return res
                .status(403)
                .json(new ApiError(403,"You are neither admin nor creator of the guild ."))
        }
        else{
            updateGuildLogo(guildId,req.file)

            return res
                .status(200)
                .json(new ApiResponse(200,"guildLogo changed succesfuuly"))
        }
    }
    catch(error){
        console.log(`changeGuildLogo Error : ${error}`)
        return res
            .status(500)
            .json(new ApiError(500,`Server Error : ${error}`))
    }
})
export default router