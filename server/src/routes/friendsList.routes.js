import express from "express";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { User } from "../models/user.models.js";
import { verifyJWT } from "../middlewares/jwtAuth.js";

const router = express.Router();

router.get("/friends", verifyJWT , async (req, res) => {
  try {
    const myId = req.user._id

    // Step 1: get current user
    const user = await User.findById(myId).select("friends");

    if (!user) {
      return res
        .status(404)
        .json(new ApiError(404, "User not found"));
    }

    // Step 2: fetch all friends using $in
    const friends = await User.find({
      _id: { $in: user.friends }
    }).select("fullName userName avatar.url");

    // console.log("RAW FRIENDS FROM DB:", friends);

    // Step 3: format response
    const formattedFriends = friends.map(friend => ({
      _id: friend._id,
      fullName: friend.fullName,
      userName: friend.userName,
      avatar: friend.avatar?.url || null
    }));

    return res
      .status(200)
      .json(new ApiResponse(200, formattedFriends, "Friends fetched successfully"));

  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json(new ApiError(500, "Server error"));
  }
});

export default router;