import { Guild } from "../models/guild.models.js"
import { ApiError } from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { verifyJWT } from "../middlewares/jwtAuth.js"
import { uploadOnCloudinary } from "../utils/cloudinary.js"
import { upload } from "../middlewares/multer.js"
import express from "express"

const router = express.Router()
router.post("/createGuild/:myId", verifyJWT, upload.single("guildDp"), async (req, res) => {
    try {
        const { guildName } = req.body
        const { members } = req.body
        const { creator } = req.body

        if (!guildName || !members || !creator) {
            return res
                .status(404)
                .json(new ApiError(404, "GuildName or members or creator not found"))
        }

        const parsedMembers = JSON.parse(members);
        const membersList = [...parsedMembers, creator];

        const localFilePath = req.file?.path;

        let dpUrl = "";
        let dpPublicId = "";

        if (localFilePath) {
            const cloudinaryResponse = await uploadOnCloudinary(localFilePath);

            dpUrl = cloudinaryResponse?.secure_url;
            dpPublicId = cloudinaryResponse?.public_id;
        }

        const guild = await Guild.create({
            guildLogo: {
                url: dpUrl,
                public_id: dpPublicId
            },
            guildName: guildName,
            members: membersList,
            creator: creator
        })



        return res
            .status(200)
            .json(new ApiResponse(200, "Guild created successfully"))
    }
    catch (error) {
        console.log(`createGuild error : ${error}`)
        return res
            .status(500)
            .json(new ApiError(500, `Server error : ${error}`))
    }
})

export default router