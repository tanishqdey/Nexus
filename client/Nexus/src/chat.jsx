import { useState, useEffect } from 'react'
import { io } from "socket.io-client";
import { useRef } from "react";
import sampleLogo from "../src/assets/Sample_logo.png"


const chat = () => {

    const myUserName = localStorage.getItem("username")
    const token = localStorage.getItem("accessToken")
    const myId = localStorage.getItem("userId")
    const chatReceiverId = localStorage.getItem("chatReceiver")
    const chatPartnerAvatar = localStorage.getItem("chatPartnerAvatar")
    const chatPartnerUserName = localStorage.getItem("chatPartner")
    const avatarUrl = localStorage.getItem("avatarUrl")

    const [socket, setSocket] = useState(null)
    const [chat, setChat] = useState("")
    const [messages, setMessages] = useState([])
    const bottomRef = useRef(null); // just for auto-scroll

    useEffect(() => {

        // connect socket
        const newSocket = io("http://localhost:4000", {
            auth: { token }
        })
        setSocket(newSocket)

        // listen incoming messages ONCE
        newSocket.on("pvt_msg", msg => {
            setMessages(prev => [...prev, msg])
        })

        // fetch old messages
        async function fetchMessages() {
            const API_URL = import.meta.env.VITE_SERVER_PORT

            const res = await fetch(
                `http://localhost:${API_URL}/api/chat/messages/${chatReceiverId}`,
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

    }, [chatReceiverId])   // reload when chat changes

    // below code was just for checking what I am getting from backend and db.

    // useEffect(() => {
    //     if (!socket) return;

    //     socket.on("pvt_msg", msg => {
    //         console.log("Received from server:", msg);   // ✅ STEP 3
    //     });

    //     return () => socket.off("pvt_msg");
    // }, [socket]);

    // useEffect(() => {
    //     console.log("message updated : ", messages)
    // }, [messages])


    // send message
    function sendMessage() {
        if (!chat.trim() || !socket) return

        socket.emit("pvt_msg", {
            to: chatReceiverId,
            text: chat
        })

        console.log("sending : ", chat)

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
                <div className="flex flex-col h-full" data-id="gw037s46">
                    {/* Logo */}
                    <div className="p-4 border-b border-gray-800" data-id="y82bm01s">
                        <h1
                            className="text-sm md:text-2xl font-bold gradient-text text-center md:text-left"
                            data-id="8ry567d5"
                        >
                            NEXUS
                        </h1>
                    </div>
                    {/* Navigation Items */}
                    <nav className="flex-1 p-2 space-y-1 mt-4" data-id="admv21qb">
                        <a
                            href={`/profile/${myId}`}
                            className="nav-item flex items-center p-3 rounded-lg transition-all duration-200"
                            data-id="phyik42y"
                        >
                            <i
                                className="fas fa-user-circle text-xl md:text-lg w-8 text-center md:mr-3"
                                data-id="k7ko07c2"
                            />
                            <span className="hidden md:block" data-id="8kb4vag1">
                                Profile
                            </span>
                        </a>
                        <a
                            href="#"
                            className="nav-item flex items-center p-3 rounded-lg transition-all duration-200"
                            data-id="bby7ag0w"
                        >
                            <i
                                className="fas fa-users text-xl md:text-lg w-8 text-center md:mr-3"
                                data-id="u0si62jt"
                            />
                            <span className="hidden md:block" data-id="v7q18vyq">
                                Community
                            </span>
                        </a>
                        <a
                            href={`/friends/${myId}`}
                            className="nav-item flex items-center p-3 rounded-lg transition-all duration-200"
                            data-id="5qmzh32r"
                        >
                            <i
                                className="fas fa-user-friends text-xl md:text-lg w-8 text-center md:mr-3"
                                data-id="zspm5lc2"
                            />
                            <span className="hidden md:block" data-id="dbe6nfhb">
                                Friends
                            </span>
                        </a>
                        <a
                            href={`/notifications/${myId}`}
                            className="nav-item flex items-center p-3 rounded-lg transition-all duration-200"
                            data-id="5qmzh32r"
                        >
                            <span class="material-symbols-outlined mr-[16px] ml-[4px]">
                                notifications
                            </span>
                            <span className="hidden md:block" data-id="dbe6nfhb">
                                Notifications
                            </span>
                        </a>
                        <a
                            href={`/chatUI/${myId}`}
                            className="nav-item active flex items-center p-3 rounded-lg transition-all duration-200"
                            data-id="skeabjg6"
                        >
                            <i
                                className="fas fa-comment-alt text-xl md:text-lg w-8 text-center md:mr-3"
                                data-id="mttuxnq6"
                            />
                            <span className="hidden md:block" data-id="9yi59tjp">
                                Chat
                            </span>
                        </a>
                        <a
                            href="/searchUser"
                            className="nav-item flex items-center p-3 rounded-lg transition-all duration-200"
                            data-id="phyik42y"
                        >
                            <span class="material-symbols-outlined">
                                person_search
                            </span>
                            <span className="ml-4 hidden md:block" data-id="8kb4vag1">
                                Search People
                            </span>
                        </a>
                    </nav>
                    {/* User Profile Mini */}
                    <div className="p-4 border-t border-gray-800 mt-auto" data-id="6nvqvu9o">
                        <div className="flex items-center" data-id="6sfs4kmk">
                            <div
                                className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-700 to-purple-700 flex items-center justify-center"
                                data-id="deqha12s"
                            >
                                <img src={avatarUrl || sampleLogo} alt='profile' onError={(e) => (e.target.src = sampleLogo)} className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-700 to-purple-700 flex items-center justify-center" />
                                {/* <i className="fas fa-user text-lg" data-id="osuzp04r" /> */}
                            </div>
                            <div className="ml-3 hidden md:block" data-id="tqtbhjaj">
                                <p className="font-medium" data-id="xs8iq1ac">
                                    {myUserName}
                                </p>
                                <p className="text-xs text-gray-400" data-id="z78r4voq">
                                    Premium Member
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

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
                <input
                    type="chat"
                    id="chat"
                    name="chat"
                    value={chat}
                    className="input-field ml-[20px] w-[60vw] md:w-[68vw] px-4 py-2 rounded-lg focus:outline-blue-300 text-white border border-grey-800 fixed bottom-12"
                    data-id="b41pj5nx"
                    onChange={e => { setChat(e.target.value) }}
                />
                <button
                    id="sendMessage"
                    className="mb-12 w-[9vw] md:w-[4vw] mt-6 bg-violet-900 text-white font-bold text-2xl py-1 px-2 rounded-2xl hover:bg-green-900 transition duration-300 cursor-pointer fixed bottom-0 left-[88vw]"
                    data-id="8afeobrw"
                    onClick={sendMessage}
                ><span class="material-symbols-outlined">
                        send
                    </span></button>
            </div>

        </>
    )
}

export default chat
