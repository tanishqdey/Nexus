import express from "express";
import bcrypt from "bcrypt";
import generateOtp from "../controllers/generateOtp.controllers.js";
import { Otp } from "../models/otp.models.js";
import { User } from "../models/user.models.js"
import { Resend } from "resend"
import { ApiResponse } from "../utils/ApiResponse.js";
import { ApiError } from "../utils/ApiError.js";
import dotenv from "dotenv";
dotenv.config();

const router = express.Router()
const resend = new Resend(process.env.RESEND_API_KEY)

router.post("/sendOtp", async (req, res) => {
    try {
        const { email } = req.body

        //console.log("SEND OTP ROUTE HIT");
        //console.log("BODY:", req.body);


        const user = await User.findOne({ email }).select("-password")

        if (user) {
            const otp = generateOtp();
            const hashedOTP = await bcrypt.hash(otp, 10);

            await Otp.deleteMany({ email }); // deletes old otps

            // Creating and storing new otp (hashed format)
            await Otp.create({
                email: email,
                otp: hashedOTP,
                expiresAt: new Date(Date.now() + 5 * 60 * 1000) // 5 mins
            })

            await resend.emails.send({
                from: "OTP Verification <onboarding@resend.dev>",
                to: email,
                subject: "Your OTP Code",
                html: `
        <h2>Email Verification</h2>
        <p>Your OTP is:</p>
        <h1>${otp}</h1>
        <p>This OTP will expire in 5 minutes.</p>
      `
            });

            return res
                .status(201)
                .json(new ApiResponse(201,"OTP sent Successfully."))
        }
        else{
            return res
                .status(404)
                .json(new ApiError(404,"No user with such email found."))
        }

    }
    catch {
        return res
            .status(500)
            .json(new ApiError(500,"Server failed to send OTP."))

    }
})

export default router