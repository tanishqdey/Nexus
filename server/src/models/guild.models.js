import mongoose from "mongoose";

const guildSchema = new mongoose.Schema({
    guildLogo: {
    url: String,
    public_id: String
    },
    guildName: {
        type: String,
        required: true
    },
    members: [{
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref : "User"
    }],
    creator: {
        type: mongoose.Schema.Types.ObjectId,
        required : true,
        ref : "User"
    },
    admins:[{
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref : "User"
    }]

},{timeseries : true})

export const Guild = mongoose.model("Guild", guildSchema)

