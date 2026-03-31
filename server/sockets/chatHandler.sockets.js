import { Message } from "../src/models/messages.models.js";

async function chatHandler(io, socket) {
    try {

        // 1 on 1 chat 

        socket.on("pvt_msg", async ({ to, text }) => {

            console.log("Received : ", text)

            const msg = await Message.create({
                sender: socket.user._id,
                receiver: to,
                message: text
            })

            socket.to(to).emit("pvt_msg", msg)  // this sends msg to receiver

            socket.emit("pvt_msg", msg)  // khudke frontend pe bhi toh dikhna chahiye

        })


        // GuildChat

        socket.on("group_msg", async ({ guildId, message }) => {
            console.log("Received group_msg : ", message)

            const group_msg = await Message.create({
                sender: socket.user._id,
                guild: guildId,
                message: message
            })

            const populatedMsg = await Message.findById(group_msg._id)
                .populate("sender", "userName avatar")

            io.to(guildId).emit("guild_msg", populatedMsg)  // this sends msg to all guild members
        })
    }
    catch {
        console.log("chatHandler error")
    }

}


export { chatHandler }