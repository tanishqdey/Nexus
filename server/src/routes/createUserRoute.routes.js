import express from 'express';
import jwt from "jsonwebtoken";
import { User } from '../models/user.models.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';


const router = express.Router();

router.post("/user", async (req, res) => {
  try {
    const newUser = await User.create(req.body);

    // CREATE JWT TOKEN
        const accessToken = jwt.sign(
          { _id: newUser._id, email: newUser.email },
          process.env.JWT_SECRET,
          { expiresIn: "7d" }
        );
    
    
        return res
          .status(201)
          .json(new ApiResponse(201,{user : newUser,accessToken},"User created successfully"))

  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json(new ApiError(500, "User not created!"));
  }
});




export default router;