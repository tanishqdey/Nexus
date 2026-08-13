import express from "express"
import { ApiError } from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { User } from "../models/user.models.js"
import { verifyJWT } from "../middlewares/jwtAuth.js"

const router = express.Router()

router.get("/notifications", verifyJWT , async (req, res) => {
    try {
        const receiverId = req.user._id
        const user = await User.findById(receiverId).populate("friendRequestsReceived","fullName userName")

        if (!user) {
            return res
                .status(404)
                .json(new ApiError(404, "User not found !"))
        }
        else {
            return res
                .status(201)
                .json(new ApiResponse(201,user.friendRequestsReceived,"User found ! Now you can have their details."))

        }
    }
    catch{
        return res
            .status(500)
            .json(new ApiError(500,"Server error"))
    }

})

export default router