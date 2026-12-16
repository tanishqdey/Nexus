import { useState, useEffect } from 'react'
import { io } from "socket.io-client";
import { useRef } from "react";
import sampleLogo from "../src/assets/Sample_logo.png"
import Sidebar from './sideBar_navigation';


const chat = () => {

    const myUserName = localStorage.getItem("username")
    const token = localStorage.getItem("accessToken")
    const myId = localStorage.getItem("userId")
    const chatPartner = localStorage.getItem("chatPartner")
    const chatPartnerAvatar = localStorage.getItem("chatPartnerAvatar")
    const chatPartnerUserName = localStorage.getItem("chatPartnerUserName")
    const avatarUrl = localStorage.getItem("avatarUrl")

    const [socket, setSocket] = useState(null)
    const [chat, setChat] = useState("")
    const [messages, setMessages] = useState([])
    const bottomRef = useRef(null); // just for auto-scroll

    useEffect(() => {
        const API_URL = import.meta.env.VITE_Backend_Url
        // connect socket
        const newSocket = io(`${API_URL}`, {
            auth: { token }
        })
        setSocket(newSocket)

        // listen incoming messages ONCE
        newSocket.on("pvt_msg", msg => {
            setMessages(prev => [...prev, msg])
        })

        // fetch old messages
        async function fetchMessages() {
            const API_URL = import.meta.env.VITE_Backend_Url

            const res = await fetch(
                `${API_URL}/api/chat/messages/${chatPartner}`,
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

        fetchMessages()

        return () => {
            newSocket.disconnect()
        }

    }, [chatPartner])   // reload when chat changes


    // send message
    function sendMessage() {
        if (!chat.trim() || !socket) return

        socket.emit("pvt_msg", {
            to: chatPartner,
            text: chat
        })

        //console.log("sending : ", chat)

        setChat("")
    }

    // for auto-scroll

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);



    return (
        <>
            <meta charSet="UTF-8" data-id="lhr46jqz" />
            <meta
                name="viewport"
                content="width=device-width, initial-scale=1.0"
                data-id="ngm8c57s"
            />
            <title data-id="svqp0cr3">NEXUS | Chat</title>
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
                        <img src={chatPartnerAvatar || sampleLogo} alt='profile' onError={(e) => (e.target.src = sampleLogo)} className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-700 to-purple-700 flex items-center justify-center" />
                        {/* <i className="fas fa-user text-lg" data-id="osuzp04r" /> */}
                    </div>
                    <div className="ml-3 block" data-id="tqtbhjaj">
                        <p className="font-medium" data-id="xs8iq1ac">
                            {chatPartnerUserName}
                        </p>
                    </div>
                </div>

                <div className="glass-card p-6 h-[80vh] md:h-[83vh] ml-[20px] overflow-y-auto" data-id="69j3x0am">
                    {messages.map(e => (
                        <div key={e._id} className={`parent w-full flex ${e.sender === myId ? "justify-end" : "justify-start"
                            }`}>
                            {e.sender === myId ? (
                                <div className="myMsg bg-indigo-600 inline-block max-w-[70%] px-3 md:px-4 py-1 md:py-2 rounded-2xl break-words mt-[10px]"> {e.message} </div>
                            ) : (
                                <div className="otherMsg bg-purple-900 inline-block max-w-[70%] px-3 md:px-4 py-1 md:py-2 rounded-2xl break-words mt-[10px] justify-end"> {e.message} </div>
                            )}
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
