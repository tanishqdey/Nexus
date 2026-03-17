import { useState, useEffect } from 'react'
import sampleLogo from "../src/assets/Sample_logo.png"
import Sidebar from './sideBar_navigation'

const notifications = () => {

    const myId = localStorage.getItem("userId")
    const myUsername = localStorage.getItem("username")
    const avatarUrl = localStorage.getItem("avatarUrl")
    //const [pageRefresher, setPageRefresher] = useState(0);
    const [notification, setNotification] = useState("");

    const [friendRequests, SetFriendRequests] = useState([])

    async function fetchUserData() {

            const API_URL = import.meta.env.VITE_SERVER_PORT;


            const res = await fetch(`http://localhost:${API_URL}/api/friendRequests/notifications/${myId}`, {
                method: "POST",
                headers: {
                    "content-type": "application/json",
                },
                cache: "no-store",
                body: JSON.stringify({
                    receiverId: myId
                })
            })

            const data = await res.json()
            //console.log(data)

            SetFriendRequests(data.data)
        }

    useEffect(() => {
        fetchUserData()
    }, [])
    //console.log(friendRequests)

    async function acceptFR(userId) {

        const API_URL = import.meta.env.VITE_SERVER_PORT;

        const senderId = userId;


        const res = await fetch(`http://localhost:${API_URL}/api/acceptFriendRequest/afr/${myId}`, {
            method: "POST",
            headers: {
                "content-type": "application/json",
            },
            cache: "no-store",
            body: JSON.stringify({
                receiverId: myId,
                senderId: senderId
            })
        })
        const data = res.json()
        console.log(data)

        setNotification("Friend Request Accepted !");

        // Clear message after 4 seconds
        setTimeout(() => setNotification(""), 4000);

        //setPageRefresher(prev => prev + 1);

        if (res.ok) {
            await fetchUserData()
        }

    }

    async function rejectFR(userId) {

        const API_URL = import.meta.env.VITE_SERVER_PORT;

        const senderId = userId;


        const res = await fetch(`http://localhost:${API_URL}/api/rejectFriendRequest/rfr/${myId}`, {
            method: "POST",
            headers: {
                "content-type": "application/json",
            },
            cache: "no-store",
            body: JSON.stringify({
                receiverId: myId,
                senderId: senderId
            })
        })
        const data = res.json()
        console.log(data)

        setNotification("Friend Request Rejected !");

        // Clear message after 4 seconds
        setTimeout(() => setNotification(""), 4000);

        //setPageRefresher(prev => prev + 1);

        if (res.ok) {
            await fetchUserData()
        }

    }



    return (
        <>


            <meta charSet="UTF-8" data-id="lhr46jqz" />
            <meta
                name="viewport"
                content="width=device-width, initial-scale=1.0"
                data-id="ngm8c57s"
            />
            <title data-id="svqp0cr3">NEXUS | Notifications</title>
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
                    myUserName={myUsername}
                    avatarUrl={avatarUrl}
                    sampleLogo={sampleLogo}
                />

            </div>
            <div className="flex-1 ml-20 md:ml-64 p-6 relative" data-id="98kjscl1">
                <div className="text-3xl md:text-5xl text white ml-[10vw] md:ml-[30vw] font-bold mb-[5vh]">Notifications</div>

                <div className="w-[80vw] h-[1px] bg-gradient-to-r from-transparent via-purple-500 to-transparent mb-3"></div>


                {notification && (
                    <div className="fixed top-12 left-1/2 transform -translate-x-1/2 z-50 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg text-xs md:text-sm font-bold animate-bounce">
                        {notification}
                    </div>
                )}

                {friendRequests.map(e => (
                    <div key={e._id} className="glass-card px-3 py-1 md:p-6 mb-6 relative" data-id="v591g0eh">
                        <div className="pulse-halo" data-id="169swn37" />
                        <div className='flex flex-col md:flex-row md:gap-[25vw] items-center justify-between'>
                            <div
                                className="flex flex-row items-center"
                                data-id="vwb4k5cm"
                            >
                                <div
                                    className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-indigo-700 to-purple-700 flex items-center justify-center md:mb-0 md:mr-6"
                                    data-id="rnj2motw"
                                >
                                    <img
                                        src={e.avatar?.url || sampleLogo}
                                        alt='profile'
                                        className='w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-indigo-700 to-purple-700 flex items-center justify-center md:mb-0 md:mr-6 md:ml-6'
                                    />
                                    {/* <i className="fas fa-user text-4xl" data-id="lcz4klut" /> */}
                                </div>
                                <div className="flex flex-col text-left" data-id="m8yiceee">

                                    <div className="flex flex-col mt-7 ml-3">
                                        <h1
                                            className="text-xl md:text-3xl font-bold mb-1"
                                            id="profile-name"
                                            data-id="w81ygwj4"
                                        >
                                            {e.userName}
                                        </h1>

                                        <p
                                            className="text-gray-400 mb-3"
                                            id="profile-title"
                                            data-id="ndgik1sj"
                                        >
                                            {e.fullName}
                                        </p>
                                    </div>
                                    <div
                                        className="flex justify-center md:justify-start space-x-2"
                                        data-id="ujlhmrpx"
                                    >
                                        <span
                                            className="px-3 py-1 bg-purple-900 bg-opacity-30 rounded-full h-[30px] text-sm hidden md:block"
                                            data-id="fcqzdti7"
                                        >
                                            Nexian
                                        </span>
                                        <span
                                            className="px-3 py-1 bg-indigo-800 rounded-full h-[30px] text-sm hidden md:block"
                                            data-id="8k0iqni4"
                                        >
                                            Gamer
                                        </span>
                                        <a
                                            className="gradient-text px-3 md:px-8 py-2 rounded-full hover:shadow-sm hover:shadow-pink-500/30 transition-all text-sm font-medium cursor-pointer w-fit md:w-[10vw]"
                                            data-id="w5vtkmfk"
                                            href={`/userProfile/${e._id}`}
                                        >
                                            See Profile
                                        </a>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <button
                                    className="px-3 py-1 bg-green-800 md:bg-gray-800 rounded-xl md:w-[12vw] text-xs md:text-sm text-bold md:mt-[10vh] hover:bg-blue-700 cursor-pointer ml-10 md:ml-0"
                                    data-id="8k0iqni4"
                                    onClick={() => { acceptFR(e._id) }}
                                >
                                    Accept Friend Request
                                </button>
                                <button
                                    className="px-3 py-1 bg-red-800 md:bg-gray-800 rounded-xl md:w-[12vw] text-xs md:text-sm text-bold mt-3 md:mt-[3vh] md:mb-[3vh] hover:bg-red-700 cursor-pointer ml-10 md:ml-0"
                                    data-id="8k0iqni4"
                                    onClick={() => { rejectFR(e._id) }}
                                >
                                    Reject Friend Request
                                </button>
                            </div>

                        </div>
                    </div>

                ))}

                {friendRequests.length === 0 && (
                    <div className="glass-card p-8 text-center mt-10">
                        <h3 className="text-xl gradient-text mb-2 font-bold">Nothing new here yet</h3>
                        <p className="text-gray-400">
                            We'll let you know when something new happens
                        </p>
                    </div>
                )}



            </div>
        </>

    )
}

export default notifications
