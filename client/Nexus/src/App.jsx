import { Routes, Route } from "react-router-dom";
import Landing from './landingPage.jsx';
import SignUp from './signUp.jsx';
import SignIn from "./signIn.jsx";
import Profile from "./mainProfile.jsx"
import Otp from "./otp.jsx"
import SearchUser from "./searchUser.jsx";
import UserProfile from "./userProfile.jsx";
import Notifications from "./notifications.jsx";
import Friends from "./friends.jsx"
import Chat from "./chat.jsx"
import ChatUI from "./chatUI.jsx";
import Features from "./features.jsx"
import GuildList from "./guildList.jsx";
import GuildUi from "./guildUi.jsx"
import GuildChat from "./guildChat.jsx"


const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/SignUp" element={<SignUp />} />
      <Route path="/SignIn" element={<SignIn />} />
      <Route path="/Profile/:id" element={<Profile />} />
      <Route path="/otp" element={<Otp />} />
      <Route path="/searchUser" element={<SearchUser />} />
      <Route path="/userProfile/:id" element={<UserProfile />} />
      <Route path="/notifications/:id" element={<Notifications />} />
      <Route path="/friends/:id" element={<Friends />} />
      <Route path="/chat/:id" element={<Chat />} />
      <Route path="/chatUI/:id" element={<ChatUI />} />
      <Route path="/explore/features" element={<Features />} />
      <Route path="/guildList/:id" element={<GuildList />} />
      <Route path="/guildData/:gid" element={<GuildUi />} />
      <Route path="/guildChat/:gid" element={<GuildChat />} />
    </Routes>
    
  )
}

export default App
