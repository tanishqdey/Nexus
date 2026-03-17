import { User } from "../models/user.models.js"
import { ApiError } from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { verifyJWT } from "../middlewares/jwtAuth.js"
import express from "express"
import mongoose from "mongoose"

const router = express.Router()

router.post("/:userId/gamesAndTags",verifyJWT,async (req, res) => {
    try {
        const { searchGames = [] } = req.body
        const { searchTags = [] } = req.body
        const currentUserId = new mongoose.Types.ObjectId(req.user._id)

        if ((searchGames.length === 0) && (searchTags.length === 0)) {
            return res
                .status(404)
                .json(new ApiError(404, "Nothing found at backend"))
        }
        else {
            const users = await User.aggregate([
                {
                    $match: {
                        _id: { $ne: currentUserId }
                    }
                },
                {
                    $addFields: {
                        gameMatches: {
                            $size: {
                                $setIntersection: [{ $ifNull: ["$games", []] },
                                    searchGames]
                            }
                        },
                        tagMatches: {
                            $size: {
                                $setIntersection: [{ $ifNull: ["$tags", []] },
                                    searchTags]
                            }
                        }
                    }
                },
                {
                    $addFields: {
                        score: { $add: ["$gameMatches", "$tagMatches"] }
                    }
                },
                {
                    $match: {
                        score: { $gt: 0 }   // only users with at least one match
                    }
                },
                {
                    $sort: { score: -1 } // more matches appear first
                },
                {
                    $project: {
                        userName: 1,
                        fullName: 1,
                        avatarUrl: "$avatar.url",
                        gameMatches: 1,
                        tagMatches: 1,
                        score: 1
                    }
                }
            ]);

            return res
                .status(201)
                .json(new ApiResponse(201, users, "Users found"))
        }
    }
    catch (error) {
        console.log(`searchGamesAndTags Error : ${error}`)
        return res
            .status(500)
            .json(new ApiError(500, `searchGamesAndTags Error : ${error}`))
    }
})

export default router