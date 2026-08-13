import express from "express"
import { uploadProfileImage } from "../controllers/upload_profileImage.controller.js"
import { verifyJWT } from "../middlewares/jwtAuth.js"
import { upload } from "../middlewares/multer.js"

const router = express.Router()

// Middleware order matters , it executes left to right ... So verify first then upload

router.post("/update-dp", verifyJWT , upload.single("image") , uploadProfileImage)

export default router