import express from "express";
import bcrypt from "bcrypt";
import { Otp } from "../models/otp.models.js";
import { User } from "../models/user.models.js"
import { ApiResponse } from "../utils/ApiResponse.js";
import { ApiError } from "../utils/ApiError.js";

const router = express.Router()

router.post("/verifyOtp",async(req,res)=>{
    try{

        const {email} = req.body
        const { otp } = req.body

        if (!email || !otp) {
      return res
        .status(400)
        .json(new ApiError(400, "Email and OTP are required"));
    }

        const user = await User.findOne({email}).select("-password")
        const storedOtp = await Otp.findOne({email})

        if(user && storedOtp){
            const isMatch = await bcrypt.compare(otp,storedOtp.otp)
            if(!isMatch){
                return res
                    .status(401)
                    .json(new ApiError(401,"Invalid OTP"))
            }
            else{
                await Otp.deleteOne({ email });  // To make sure verified otp can't be reused
                return res
                    .status(201)
                    .json(new ApiResponse(201,user,"OTP Verified Successfully."))
            }
        }
    }
    catch{
        return res
            .status(500)
            .json(new ApiError(500,"Server wasn't able to verify OTP"))
    }



})

export default router