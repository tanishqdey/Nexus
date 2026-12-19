import express from 'express';
import jwt from "jsonwebtoken";
import { User } from '../models/user.models.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import {generateUsernameSuggestions} from "../utils/suggestions.js"


const router = express.Router();

router.post("/user", async (req, res) => {
  try {
    const { userData } = req.body;
    const existingUser = await User.findOne({
      $or: [
        { email: userData.email },
        { userName: userData.userName }
      ]
    });

    if (existingUser) {

      if (existingUser.email === userData.email) {
        return res
          .status(409)
          .json(new ApiError(409, "Email already registered."));
      }

      const suggestions = await generateUsernameSuggestions(userData.userName);

      return res
        .status(409)
        .json(new ApiResponse(409,{ suggestions },"Username already taken. Try these alternatives."));
    }
    const newUser = await User.create(userData);

    // CREATE JWT TOKEN
    const accessToken = jwt.sign(
      { _id: newUser._id, email: newUser.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );


    return res
      .status(201)
      .json(new ApiResponse(201, { user: newUser, accessToken }, "User created successfully"))

  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json(new ApiError(500, "User not created!"));
  }
});




export default router;