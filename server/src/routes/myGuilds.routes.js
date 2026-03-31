import { Guild } from "../models/guild.models.js"
import { ApiError } from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import express from "express"

const router = express.Router()
router.get("/myGuilds/:myId",async(req,res)=>{
    try{
    const {myId} = req.params

    const myGuilds = await Guild.find({
        members : myId
    }).select("guildLogo.url guildName creator").populate("creator","userName")

    if (!myGuilds || myGuilds.length === 0) {
            return res.status(200).json(
                new ApiResponse(200, [], "No guilds found")
            );
        }

    return res
        .status(200)
        .json(new ApiResponse(200,myGuilds,"Your guilds found"))
    }
    catch(error){
        console.log(`myGuilds error : ${error}`)
        return res
        .status(500)
        .json(new ApiError(500,`Server error : ${error}`))
    }
})

export default router