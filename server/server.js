import express from "express";
// import dotenv from 'dotenv';
import cors from "cors";
// import { DbConnect } from "./src/database/dbConnection.js";
import SearchUser from "./src/routes/userFind.routes.js";
import ViewUserProfile from "./src/routes/userProfile.routes.js"
import userRoute from "./src/routes/createUserRoute.routes.js";
import userAuth from "./src/routes/userAuth.routes.js"
import userDetails from "./src/routes/profile.routes.js"
import updateAbout from "./src/routes/updateAboutRoute.routes.js"
import sendOtp from "./src/routes/sendOtp.routes.js"
import verifyOtp from "./src/routes/otpVerify.routes.js"
import SendFriendRequest from "./src/routes/sendFriendRequest.routes.js"
import fetchNotifications from "./src/routes/fetchNotifications.routes.js"
import acceptFriendRequest from "./src/routes/acceptFriendRequest.routes.js"
import rejectFriendRequest from "./src/routes/rejectFriendRequest.routes.js"
import friendsList from "./src/routes/friendsList.routes.js"
import isFriend from "./src/routes/isAlreadyFriend.routes.js"
import fetchMessages from "./src/routes/fetchMessages.routes.js"
import uploadDP from "./src/routes/profileImage.routes.js"
import addingNewtag from "./src/routes/addingNewTag.routes.js"
import updateDesc from "./src/routes/updateDesc.routes.js"
import updatingGames from "./src/routes/updatingGames.routes.js"
import fetchAllGames from "./src/routes/fetchAllGamesList.routes.js"
import fetchPersonalGl from "./src/routes/fetchPersonalGl.routes.js"
import fetchUGL from "./src/routes/fetchUGL.routes.js"
import updateAch from "./src/routes/updateAch.routes.js"
import chatUI from "./src/routes/chatUI.routes.js"
import SearchGamesAndTags from "./src/routes/searchGamesAndTags.routes.js"
import RemoveFriend from "./src/routes/removeFriend.routes.js"
import createGuild from "./src/routes/createGuild.routes.js"
import myGuilds from "./src/routes/myGuilds.routes.js"
import fetchGuildData from "./src/routes/fetchGuildData.routes.js"
import leaveGuild from "./src/routes/leaveGuild.routes.js"
import changeGuildName from "./src/routes/changeGuildName.routes.js"
import changeGuildLogo from "./src/routes/changeGuildLogo.routes.js"
import removeMemeber from "./src/routes/removeMember.routes.js"
import addMembers from "./src/routes/addMembers.routes.js"
import makeAdmins from "./src/routes/makeAdmins.routes.js"
import fetchGuildMsg from "./src/routes/fetchGuildMessages.routes.js"


/* dotenv.config({
  path: './.env'
}); */


const app = express()


app.use(cors())
app.use(express.static("public"))
app.use(express.json())

// APIs
app.get("/", (req, res) => {
  res.status(200).send("Backend is running");
});

app.use("/api",userRoute);
app.use("/api/auth",userAuth);
app.use("/api/profile",userDetails);
app.use("/api/about",updateAbout);
app.use("/api/sotp",sendOtp);
app.use("/api/votp",verifyOtp);
app.use("/api/searchUser",SearchUser);
app.use("/api/userProfile",ViewUserProfile);
app.use("/api/frs",SendFriendRequest)
app.use("/api/friendRequests",fetchNotifications)
app.use("/api/acceptFriendRequest",acceptFriendRequest)
app.use("/api/rejectFriendRequest",rejectFriendRequest)
app.use("/api/friendsList",friendsList)
app.use("/api/checkFriend",isFriend)
app.use("/api/chat",fetchMessages)
app.use("/api/dp",uploadDP)
app.use("/api/tags",addingNewtag)
app.use("/api/desc",updateDesc)
app.use("/api/fetchGList",fetchAllGames)
app.use("/api/personalgl",fetchPersonalGl)
app.use("/api/usergl",fetchUGL)
app.use("/api/saveGames",updatingGames)
app.use("/api/ach",updateAch)
app.use("/api/chatUI",chatUI)
app.use("/api/search",SearchGamesAndTags)
app.use("/api/removeFriend",RemoveFriend)
app.use("/api/guildForm",createGuild)
app.use("/api/guilds",myGuilds)
app.use("/api/fetchGuild",fetchGuildData)
app.use("/api/exit",leaveGuild)
app.use("/api/change",changeGuildName)
app.use("/api/change",changeGuildLogo)
app.use("/api/remove",removeMemeber)
app.use("/api/addMembers",addMembers)
app.use("/api/admins",makeAdmins)
app.use("/api/guildChat",fetchGuildMsg)


// DbConnect()
/*.then(()=>{
    app.listen(process.env.PORT || 5000 , ()=>{
        console.log(`Server running at port : ${process.env.PORT || 5000}`)
    })
})*/


export {app}
