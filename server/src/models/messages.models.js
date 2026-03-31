import mongoose from "mongoose"

const messageSchema = new mongoose.Schema({
    sender: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    receiver: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: function () {
            return !this.guild
        }
    },
    message: {
        type: String,
        required: true
    },
    guild: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Guild",
        required: function () {
            return !this.receiver
        }
    }
}, { timestamps: true })

const Message = mongoose.model("Message", messageSchema)

export { Message }