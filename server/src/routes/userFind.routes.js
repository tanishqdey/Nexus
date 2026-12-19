import express from "express";
import { User } from "../models/user.models.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { ApiError } from "../utils/ApiError.js"
import { verifyJWT } from "../middlewares/jwtAuth.js"
import mongoose from "mongoose";


const router = express.Router()

router.post("/username", verifyJWT, async (req, res) => {
    try {

        const { searchedUsername } = req.body
        const currentUserId = new mongoose.Types.ObjectId(req.user._id)

        const users = await User.aggregate([
            {
                $search: {
                    index: "username_autocomplete",
                    autocomplete: {
                        query: searchedUsername.trim(),
                        path: "userName"
                    }
                }
            },
            {
                $match: {
                    _id: { $ne: currentUserId }
                }
            },
            {
                $project: {
                    userName: 1,
                    fullName: 1,
                    avatar: 1
                }
            },
            {
                $limit: 10
            }
        ])


        if (users) {
            return res
                .status(201)
                .json(new ApiResponse(201, users, "Users found successfully !"))
        }
        else {
            return res
                .status(404)
                .json(new ApiError(404, "No user found !"))
        }

    }
    catch {
        return res
            .status(500)
            .json(new ApiError(500, "Server caused error !"))

    }
})


export default router
