import { Message } from "../src/models/messages.models.js";

async function chatHandler(io, socket) {
    try {
        socket.on("pvt_msg", async ({ to, text }) => {

            console.log("Received : ",text)
            
            const msg = await Message.create({
                sender: socket.user._id,
                receiver: to,
                message: text
            }) 

            socket.to(to).emit("pvt_msg", msg)  // this sends msg to receiver

            socket.emit("pvt_msg", msg)  // khudke frontend pe bhi toh dikhna chahiye

        })
    }
    catch{
        console.log("chatHandler error")
    }

}


export { chatHandler }