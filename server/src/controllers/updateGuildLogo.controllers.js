import { uploadOnCloudinary } from "../utils/cloudinary.js";
import { Guild } from "../models/guild.models.js";

async function updateGuildLogo(guildId, file) {
    if (!guildId) {
        throw new Error("GuildId not found")
    }

    if (!file) {
        throw new Error("No file found")
    }

    const cloudinaryResponse = await uploadOnCloudinary(file.path)

    if (!cloudinaryResponse) {
        throw new Error("Upload failed")
    }

    const guild = await Guild.findByIdAndUpdate(
        guildId,
        {
            guildLogo: {
                url: cloudinaryResponse.secure_url,
                public_id: cloudinaryResponse.public_id
            }
        },
        { new: true }
    )

    return guild
}
export { updateGuildLogo }