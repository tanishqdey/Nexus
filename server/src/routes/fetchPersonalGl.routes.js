import { Game } from "../models/games.model.js";
import { User } from "../models/user.models.js";
import express from "express"
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { verifyJWT } from "../middlewares/jwtAuth.js";

const router = express.Router()

router.get("/:userId/fetchPGL",verifyJWT,async (req,res)=>{
    try{
        const userId = req.user._id
        const user = await User.findById(userId)

        const personalGames = await Game.find({
            gameId:{$in:user.games}
        })

        if(!personalGames){
            return res
                .status(200)
                .json(new ApiResponse(200,"pg not found yet"))
        }
        else{
            return res
                .status(201)
                .json(new ApiResponse(201,personalGames,"pg sent to frontend"))
        }
    }
    catch(error){
        return res
            .status(500)
            .json(new ApiError(500,`Server Error : ${error}`))
    }
})

export default router