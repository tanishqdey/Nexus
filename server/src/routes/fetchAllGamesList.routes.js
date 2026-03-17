import { Game } from "../models/games.model.js";
import express from "express"
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";

const router = express.Router()

router.get("/allGames",async(req,res)=>{
    const games = await Game.find()

    if(!games){
        return res
            .status(404)
            .json(new ApiError(404,"Games not found"))
    }
    else{
        return res
            .status(201)
            .json(new ApiResponse(201,games,"Games found"))
    }
})

export default router