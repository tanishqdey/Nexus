import express from "express"
import { verifyJWT } from "../middlewares/jwtAuth.js"
import { User } from "../models/user.models.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js"


const router = express.Router()

router.put("/:userId/personalGl", verifyJWT, async (req, res) => {
    try {
        if (!req.user) {
            return res
                .status(401)
                .json(new ApiError(401, "Unauthorized"))
        }

        const userId = req.user._id
        const { savedGames } = req.body

        if (!Array.isArray(savedGames)) {
            return res
                .status(400)
                .json(new ApiError(400, "savedGames must be an array"))
        }

        const user = await User.findById(userId)

        if (!user) {
            return res
                .status(404)
                .json(new ApiError(404, "User not found"))
        }

        user.games = savedGames
        await user.save()

        return res
            .status(200)
            .json(new ApiResponse(200, user.games, "Games updated successfully"))

    } catch (error) {
        console.error(error)
        return res
            .status(500)
            .json(new ApiError(500, `Server Error : ${error.message}`))
    }
})
export default router
