import express from "express"
import { User } from "../models/user.models.js"
import { verifyJWT } from "../middlewares/jwtAuth.js"
import { ApiError } from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js"

const router = express.Router()
router.post("/:userId/updateDesc",verifyJWT,async (req,res)=>{
    try{
        const {updatedDescription} = req.body
        const userId = req.user._id
        if(!updatedDescription){
            return res
                .status(404)
                .json(new ApiError(404,"Description not found"))
        }
        else{
            const user = User.findById(userId)
            if(!user){
                return res
                    .status(404)
                    .json(new ApiError(404,"User not found"))
            }
            else{
                await User.findByIdAndUpdate(userId,{description : updatedDescription})
                return res
                    .status(201)
                    .json(new ApiResponse(201,"Description updated successfully"))
            }
        }
    }
    catch(error){
        return res
            .status(500)
            .json(new ApiError(500,`Server problem : ${error}`))
    }
})

export default router