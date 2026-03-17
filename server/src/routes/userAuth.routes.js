import express from 'express';
import { User } from '../models/user.models.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import jwt from "jsonwebtoken";

const router = express.Router();


router.post("/login", async (req, res) => {
    const {email,password} = req.body
  try {
    const alreadyUser = await User.findOne({email});
    if (!alreadyUser){
        return res
          .status(404)
          .json(new ApiError(404, "User not found !"));

    }


    const isvalid = await alreadyUser.isPassCorrect(password)
    if(!isvalid){
        return res
          .status(404)
          .json(new ApiError(404,"Wrong password !"));
    }

    // CREATE JWT TOKEN
    const accessToken = jwt.sign(
      { _id: alreadyUser._id, email: alreadyUser.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );


    return res
      .status(201)
      .json(new ApiResponse(201,{user : alreadyUser,accessToken},"User created successfully"))

  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json(new ApiError(500, "User Auth failed !"));
  }
});

export default router