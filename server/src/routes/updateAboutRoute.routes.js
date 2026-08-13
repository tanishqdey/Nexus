import express from 'express';
import { User } from '../models/user.models.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { verifyJWT } from '../middlewares/jwtAuth.js';

const router = express.Router();

router.post("/updateAbout", verifyJWT , async (req,res)=>{
    try{
        const {updatedAbout} = req.body;
        //console.log(req.body)
        const userId = req.user._id;

        //console.log("BODY:", req.body);
        //console.log("DESC:", updatedDesc);

        await User.findByIdAndUpdate(userId,{about : updatedAbout});
        return res
      .status(200)
      .json(new ApiResponse(200, "User about updated successfully"));
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json(new ApiError(500, "Updating user about failed !"));
  }
});

export default router 