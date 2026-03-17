import express from "express"
import { User } from "../models/user.models.js"
import { ApiError } from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { verifyJWT } from "../middlewares/jwtAuth.js"

const router = express.Router()

router.post("/:myId",verifyJWT,async (req,res)=>{
    try{
        const userId = req.user._id
        const {friendId} = req.body

        const user = await User.findById(userId)
        const onceFriend = await User.findById(friendId)

        if(!user){
            return res
                .status(404)
                .json(new ApiError(404,"User not found"))
        }
        if(!friendId){
            return res
                .status(404)
                .json(new ApiError(404,"FriendId not found"))
        }
        if(!onceFriend){
            return res
                .status(404)
                .json(new ApiError(404,"Friend not found"))
        }

        user.friends.pull(friendId)
        onceFriend.friends.pull(userId)

        await user.save()
        await onceFriend.save()

        return res
            .status(200)
            .json(new ApiResponse(200, null, "Friend removed successfully"))
    }
    catch(error){
        return res
            .status(500)
            .json(new ApiResponse(500,error))
    }
})

export default router