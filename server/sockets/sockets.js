import http from "http"
import { app } from "../server.js"
import dotenv from 'dotenv';
import { Server } from "socket.io"
import jwt from "jsonwebtoken"
import { chatHandler } from "../sockets/chatHandler.sockets.js"
import { DbConnect } from "../src/database/dbConnection.js";
import { Guild } from "../src/models/guild.models.js";


const server = http.createServer(app)

dotenv.config({
    path: '../.env'
});

const front_url = process.env.Frontend_Url

const io = new Server(server, {
    cors: { origin: `${front_url}` }
})

io.use((socket, next) => {
    try {
        const token = socket.handshake.auth.token;
        if (!token) return next(new Error("No token"));

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        socket.user = decoded; // attach user to socket

        next();
    } catch (err) {
        next(new Error("Invalid token"));
    }
});

try {
    io.on("connection", async (socket) => {
        console.log("Socket.io connection established . Joined : ", socket.user._id)
        socket.join(socket.user._id)

        // establish socket connection and join all your guilds' sockets at once
        const userGroups = await Guild.find({
            members: socket.user._id
        }).select("_id");

        userGroups.forEach(group => {
            socket.join(group._id.toString());
        });


        chatHandler(io, socket)

        
        socket.on("disconnected", () => {
            console.log("Disconnected : ", socket.user._id)
        })

    })
}
catch (error) {
    console.log("Socket.io connection failed to establish. Error : ", error)

}

DbConnect()
    .then(() => {
        console.log("MongoDB connected ✅");

        server.listen(process.env.PORT || 5000, () => {
            console.log(`Server running on port ${process.env.PORT || 5000}`);
        });
    })
    .catch((err) => {
        console.error("MongoDB connection failed ❌", err);
    });