import express from 'express';
import { User } from '../models/user.models.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { verifyJWT } from '../middlewares/jwtAuth.js';


const router = express.Router();

router.post("/me", verifyJWT , async (req, res) => {
  try {
    const userId = req.user._id
    const user = await User.findById(userId).select("-password");

    return res
      .status(200)
      .json(new ApiResponse(200,user,"User data found successfully"));
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json(new ApiError(500, "User data not found !"));
  }
});




export default router;