import { User } from "../models/user.models.js";
import { verifyJWT } from "../middlewares/jwtAuth.js"
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js"
import express from "express"

const router = express.Router()

router.post("/:userId/updateAch", verifyJWT, async (req, res) => {
    try {
        const userId = req.user._id
        const { updatedAch } = req.body

        if (!userId) {
            return res
                .status(404)
                .json(new ApiError(404, "User not found"))
        }

        if (!updatedAch) {
            return res
                .status(404)
                .json(new ApiError(404, "Achievements not found"))
        }
        else {
            await User.findByIdAndUpdate(userId, { achievements: updatedAch })

            return res
                .status(201)
                .json(new ApiResponse(201,"Achievement updated successfully"))
        }
    }
    catch(error){
        console.log(`updateAch Server Error : ${error}`)
    }
})

export default router