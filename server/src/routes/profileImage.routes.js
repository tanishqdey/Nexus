import express from "express"
import { uploadProfileImage } from "../controllers/upload_profileImage.controller.js"
import { verifyJWT } from "../middlewares/jwtAuth.js"
import { upload } from "../middlewares/multer.js"

const router = express.Router()

router.post("/:userId/update-dp",upload.single("image"),verifyJWT,uploadProfileImage)

export default router