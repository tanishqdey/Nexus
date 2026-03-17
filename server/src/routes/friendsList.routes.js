import express from "express"
import { ApiError } from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { User } from "../models/user.models.js"

const router = express.Router()

router.post("/friends/:myId", async (req, res) => {
    try {
        const myId = req.params.myId
        console.log(myId)
        const user = await User.findById(myId).populate("friends","fullName userName")

        if (!user) {
            return res
                .status(404)
                .json(new ApiError(404, "User not found !"))
        }
        else {
            return res
                .status(201)
                .json(new ApiResponse(201,user.friends,"Friends found ! Now you can have their details."))

        }
    }
    catch{
        return res
            .status(500)
            .json(new ApiError(500,"Server error"))
    }

})

export default router