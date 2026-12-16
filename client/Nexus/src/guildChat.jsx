import { useState, useEffect } from 'react'
import { io } from "socket.io-client";
import { useRef } from "react";
import sampleLogo from "../src/assets/Sample_logo.png"
import guildSampleLogo from "../src/assets/sample_guild_logo.png"
import Sidebar from './sideBar_navigation';


const chat = () => {

    const myUserName = localStorage.getItem("username")
    const token = localStorage.getItem("accessToken")
    const myId = localStorage.getItem("userId")
    const avatarUrl = localStorage.getItem("avatarUrl")
    const guildId = localStorage.getItem("guildId")
    const guildLogo = localStorage.getItem("guildLogo")
    const guildName = localStorage.getItem("guildName")

    const [socket, setSocket] = useState(null)
    const [chat, setChat] = useState("")
    const [messages, setMessages] = useState([])
    const bottomRef = useRef(null); // just for auto-scroll


    // fetch old messages
    async function fetchMessages() {
        const API_URL = import.meta.env.VITE_Backend_Url

        const res = await fetch(
            `${API_URL}/api/guildChat/group_msg/${guildId}`,
            {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        )

        const data = await res.json()
        setMessages(data.data)
    }

    useEffect(() => {
        const API_URL = import.meta.env.VITE_Backend_Url
        // connect socket
        const newSocket = io(`${API_URL}`, {
            auth: { token }
        })
        setSocket(newSocket)

        // khudke messages khudke frontend keliye (Instant)
        newSocket.on("guild_msg", (group_msg) => {
            setMessages(prev => {
                // 🔥 prevent duplicate
                const exists = prev.some(m => m._id === group_msg._id)
                if (exists) return prev

                return [...prev, group_msg]
            })
        })

        fetchMessages()


        return () => {
            newSocket.off("guild_msg")
            newSocket.disconnect()
        }

    }, [guildId, token])   // reload when chat changes

    console.log(messages)


    // for auto-scroll

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    async function sendMessage() {
        if (!chat.trim() || !socket) {
            return
        }

        socket.emit("group_msg", {
            guildId: guildId,
            message: chat
        })

        setChat("")
    }


    function timeAgo(date) {
        const now = new Date();
        const past = new Date(date);
        const diffInSeconds = Math.floor((now - past) / 1000);

        if (diffInSeconds < 60) {
            return "Just now";
        }

        const diffInMinutes = Math.floor(diffInSeconds / 60);
        if (diffInMinutes < 60) {
            return diffInMinutes === 1
                ? "1 minute ago"
                : `${diffInMinutes} minutes ago`;
        }

        const diffInHours = Math.floor(diffInMinutes / 60);
        if (diffInHours < 24) {
            return diffInHours === 1
                ? "1 hour ago"
                : `${diffInHours} hours ago`;
        }

        const diffInDays = Math.floor(diffInHours / 24);
        if (diffInDays < 7) {
            return diffInDays === 1
                ? "1 day ago"
                : `${diffInDays} days ago`;
        }

        const diffInWeeks = Math.floor(diffInDays / 7);
        if (diffInWeeks < 4) {
            return diffInWeeks === 1
                ? "1 week ago"
                : `${diffInWeeks} weeks ago`;
        }

        const diffInMonths = Math.floor(diffInDays / 30);
        if (diffInMonths < 12) {
            return diffInMonths === 1
                ? "1 month ago"
                : `${diffInMonths} months ago`;
        }

        const diffInYears = Math.floor(diffInDays / 365);
        return diffInYears === 1
            ? "1 year ago"
            : `${diffInYears} years ago`;
    }


    return (
        <>
            <meta charSet="UTF-8" data-id="lhr46jqz" />
            <meta
                name="viewport"
                content="width=device-width, initial-scale=1.0"
                data-id="ngm8c57s"
            />
            <title data-id="svqp0cr3">NEXUS | Guild Chat</title>
            <link
                rel="stylesheet"
                href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
                data-id="tu7jivgp"
            />
            <style
                data-id="swh17kp1"
                dangerouslySetInnerHTML={{
                    __html:
                        "\n    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');\n    \n    body {\n      font-family: 'Inter', sans-serif;\n      background-color: #0a0a0a;\n      color: #f5f5f5;\n      overflow-x: hidden;\n    }\n    \n    .glass-card {\n      backdrop-filter: blur(16px) saturate(180%);\n      -webkit-backdrop-filter: blur(16px) saturate(180%);\n      background-color: rgba(26, 26, 26, 0.65);\n      border-radius: 12px;\n      border: 1px solid rgba(255, 255, 255, 0.08);\n    }\n    \n    .gradient-text {\n      background: linear-gradient(90deg, #7F00FF 0%, #E100FF 100%);\n      -webkit-background-clip: text;\n      background-clip: text;\n      color: transparent;\n    }\n    \n    .metallic-button {\n      background: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%);\n      border: 1px solid rgba(255,255,255,0.1);\n      box-shadow: 0 8px 32px rgba(127, 0, 255, 0.25);\n      position: relative;\n      overflow: hidden;\n    }\n    \n    .metallic-button::before {\n      content: '';\n      position: absolute;\n      top: -50%;\n      left: -50%;\n      width: 200%;\n      height: 200%;\n      background: linear-gradient(\n        to bottom right,\n        rgba(255,255,255,0) 0%,\n        rgba(255,255,255,0.1) 50%,\n        rgba(255,255,255,0) 100%\n      );\n      transform: rotate(30deg);\n      transition: all 0.3s ease;\n    }\n    \n    .metallic-button:hover::before {\n      left: 100%;\n    }\n    \n    .nav-item.active {\n      background: rgba(127, 0, 255, 0.15);\n      border-left: 3px solid #7F00FF;\n    }\n    \n    .nav-item:hover:not(.active) {\n      background: rgba(255, 255, 255, 0.05);\n    }\n    \n    .pulse-halo {\n      position: absolute;\n      width: 100%;\n      height: 100%;\n      border-radius: 12px;\n      background: radial-gradient(circle, rgba(127, 0, 255, 0.2) 0%, rgba(127, 0, 255, 0) 70%);\n      animation: pulse 4s infinite ease-in-out;\n      z-index: -1;\n    }\n    \n    @keyframes pulse {\n      0% { opacity: 0.5; transform: scale(0.95); }\n      50% { opacity: 1; transform: scale(1.05); }\n      100% { opacity: 0.5; transform: scale(0.95); }\n    }\n  "
                }}
            />
            {/* Sidebar Navigation */}
            <div
                className="w-20 md:w-64 h-screen bg-black border-r border-gray-800 fixed z-50 transition-all duration-300"
                data-id="v3ect6kd"
            >
                <Sidebar
                    myId={myId}
                    myUserName={myUserName}
                    avatarUrl={avatarUrl}
                    sampleLogo={sampleLogo}
                />
            </div>

            <div className="flex-1 ml-14 md:ml-20 md:ml-64 p-6 relative" data-id="98kjscl1">
                <div className="flex items-center ml-5 mb-5" data-id="6sfs4kmk">
                    <div
                        className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-700 to-purple-700 flex items-center justify-center"
                        data-id="deqha12s"
                    >
                        <img src={guildLogo || guildSampleLogo} alt='profile' onError={(e) => (e.target.src = sampleLogo)} className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-700 to-purple-700 flex items-center justify-center" />
                        {/* <i className="fas fa-user text-lg" data-id="osuzp04r" /> */}
                    </div>
                    <div className="ml-3 block" data-id="tqtbhjaj">
                        <p className="font-bold text-2xl" data-id="xs8iq1ac">
                            {guildName}
                        </p>
                    </div>
                </div>

                <div className="glass-card p-6 h-[80vh] md:h-[75vh] ml-[20px] overflow-y-auto" data-id="69j3x0am">
                    {messages.map(e => (
                        <div key={e._id} className={`parent w-full mt-4 flex ${e.sender?._id === myId ? "justify-end" : "justify-start"
                            }`}>
                            <div>
                                <div className="border border-2 border-black rounded-xl w-fit h-fit p-3 bg-gray-900">
                                    <div className="flex items-center mb-2" data-id="6sfs4kmk">
                                        <div
                                            className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-700 to-purple-700 flex items-center justify-center"
                                            data-id="deqha12s"
                                        >
                                            <img src={e.sender.avatar?.url || sampleLogo} alt='profile' onError={(e) => (e.target.src = sampleLogo)} className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-700 to-purple-700 flex items-center justify-center" />
                                        </div>
                                        <div className="ml-2 block" data-id="tqtbhjaj">
                                            <p className="font-bold text-sm" data-id="xs8iq1ac">
                                                {e.sender.userName}
                                            </p>
                                        </div>
                                    </div>
                                    {e.sender._id === myId ? (
                                        <div className="myMsg bg-indigo-600 inline-block w-fit px-3 md:px-3 py-1 md:py-2 rounded-2xl text-wrap text-sm"> {e.message} </div>
                                    ) : (
                                        <div className="otherMsg bg-purple-900 inline-block w-fit px-2 md:px-3 py-1 md:py-2 rounded-2xl text-wrap justify-end text-sm"> {e.message} </div>
                                    )}
                                </div>
                                <div className="md:mt-2 text-xs text-gray-400 ml-2">{timeAgo(e.createdAt)}</div>
                            </div>
                        </div>
                    )

                    )}

                    {/* invisible anchor for auto-scroll */}
                    <div ref={bottomRef}></div>

                </div>

                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        if (!chat.trim()) return;
                        sendMessage();
                    }}
                    className="sticky bottom-0 w-full px-4 md:px-8 py-4 bg-gradient-to-t from-black via-black/95 to-transparent"
                >
                    <div className="flex items-center gap-3 w-full max-w-6xl mx-auto p-2 rounded-2xl bg-[#171717]/95 border border-white/10 shadow-[0_8px_35px_rgba(0,0,0,0.5)] backdrop-blur-xl transition-all duration-300 focus-within:border-violet-500/60 focus-within:shadow-[0_0_25px_rgba(124,58,237,0.15)]">

                        <input
                            type="text"
                            id="chat"
                            name="chat"
                            value={chat}
                            placeholder="Type a message..."
                            autoComplete="off"
                            className="flex-1 min-w-0 bg-transparent px-4 py-2 text-white text-sm md:text-base placeholder:text-gray-500 outline-none"
                            onChange={(e) => setChat(e.target.value)}
                        />

                        <button
                            type="submit"
                            disabled={!chat.trim()}
                            className="flex items-center justify-center shrink-0 w-11 h-11 md:w-12 md:h-12 rounded-xl bg-violet-700 text-white shadow-lg shadow-violet-900/30 transition-all duration-200 hover:bg-violet-600 hover:scale-105 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
                            aria-label="Send message"
                        >
                            <span className="material-symbols-outlined text-[22px]">
                                send
                            </span>
                        </button>

                    </div>
                </form>

            </div>

        </>
    )
}

export default chat
