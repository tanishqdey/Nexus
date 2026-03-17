import { User } from "../models/user.models.js"
import express from "express"
import { ApiError } from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { verifyJWT } from "../middlewares/jwtAuth.js"

const router = express.Router()
router.post("/:userId/newTags", verifyJWT, async (req, res) => {
    try {
        const { newTag } = req.body
        if (!newTag) {
            return res
                .status(404)
                .json(new ApiError(404, "Tag not found"))
        }
        else {
            const userId = req.user._id
            const user = await User.findById(userId)

            if (!user) {
                return res.status(404).json(new ApiError(404, "User not found"))
            }

            if (user.tags.includes(newTag)) {
                return res
                    .status(200)
                    .json(new ApiError(200, "Tag already exists"))
            }
            else {
                user.tags.push(newTag)
                await user.save()
                return res
                    .status(201)
                    .json(new ApiResponse(201, "Tag added successfully"))
            }

        }
    }
    catch (error) {
        return res
            .status(500)
            .json(new ApiError(500, `Server error : ${error}`))
    }
})

export default router