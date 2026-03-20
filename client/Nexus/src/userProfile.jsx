import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import sampleLogo from "../src/assets/Sample_logo.png"
import Sidebar from './sideBar_navigation';

const userProfile = () => {

    const params = useParams();
    const userId = params.id;
    //console.log(userId)
    const myId = localStorage.getItem("userId");
    const myUserName = localStorage.getItem("username")
    const avatarUrl = localStorage.getItem("avatarUrl")
    const token = localStorage.getItem("accessToken")
    const navigate = useNavigate()

    const [userName, SetUserName] = useState("")
    const [fullName, SetFullName] = useState("")
    const [description, SetDescription] = useState("")
    const [createdAt, SetCreatedAt] = useState("")
    const [tags, SetTags] = useState([])
    const [about, SetAbout] = useState("")
    const [avatar, SetAvatar] = useState("")
    const [friendsCount, SetFriendsCount] = useState(0)
    const [notification, setNotification] = useState("")
    const [personalGames, SetPersonalGames] = useState([])
    const [achievements, SetAchievements] = useState("")
    const [hide1, SetHide1] = useState(false)
    const [hide2, SetHide2] = useState(false)

    useEffect(() => {

        async function fetchUserData() {
            const userData = {
                userName,
                fullName,
                description,
                createdAt,
                tags,
                about
            }


            const API_URL = import.meta.env.VITE_Backend_Url;


            const res = await fetch(`${API_URL}/api/userProfile/${userId}`, {
                method: "POST",
                headers: {
                    "content-type": "application/json",
                },
                body: JSON.stringify(userData)
            })

            const data = await res.json()
            //console.log(data)
            SetUserName(data.data.userName)
            SetFullName(data.data.fullName)
            if (data.data.about != null) {
                SetAbout(data.data.about)
            }
            else {
                SetAbout("User's about not available !")
            }
            SetCreatedAt(data.data.createdAt)
            if (data.data.description != null) {
                SetDescription(data.data.description)
            }
            else {
                SetDescription("User's despcription not available !")
            }
            SetTags(data.data.tags)
            SetAvatar(data.data.avatar?.url)
            SetFriendsCount(data.data.friendsCount)
            if (data.data.achievements != null) {
                SetAchievements(data.data.achievements)
            }
            else {
                SetAchievements("User's achievements not available !")
            }
        }

        fetchUserData()


        async function isAlreadyFriend() {

            const API_URL = import.meta.env.VITE_Backend_Url;

            const res = await fetch(`${API_URL}/api/checkFriend/isAlreadyFriend/${myId}`, {
                method: "POST",
                headers: {
                    "content-type": "application/json",
                },
                body: JSON.stringify({
                    userId: userId
                })
            })

            const data = await res.json()
            if (data.data.isFriend) {
                SetHide2(true)
            }
            else {
                SetHide1(true)
            }

        }
        isAlreadyFriend()

        async function personalGl() {
            const API_URL = import.meta.env.VITE_Backend_Url;

            const res = await fetch(
                `${API_URL}/api/usergl/${userId}/fetchUGL`,
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        userId: userId
                    })
                }
            )
            const data = await res.json()
            SetPersonalGames(data.data)
        }
        personalGl()

    }, [])

    console.log(personalGames)

    function formatFullDate(dateString) {
        const date = new Date(dateString);

        if (isNaN(date)) return "Invalid date";

        return date.toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });
    }

    const createdIdAt = formatFullDate(createdAt)

    async function friendRequestSend() {
        const API_URL = import.meta.env.VITE_Backend_Url;


        const res = await fetch(`${API_URL}/api/frs/friendRequestSend`, {
            method: "POST",
            headers: {
                "content-type": "application/json",
            },
            body: JSON.stringify({
                senderId: myId,
                receiverId: userId
            })
        })
        const data = res.json()

        setNotification("Friend Request sent !");

        // Clear message after 4 seconds
        setTimeout(() => setNotification(""), 4000);

    }

    return (
        <>


            <meta charSet="UTF-8" data-id="lhr46jqz" />
            <meta
                name="viewport"
                content="width=device-width, initial-scale=1.0"
                data-id="ngm8c57s"
            />
            <title data-id="svqp0cr3">NEXUS | User's Profile</title>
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
            {/* Main Content */}
            <div className="flex-1 ml-20 md:ml-64 p-6 relative" data-id="98kjscl1">
                {/* Profile Header */}
                <div className="glass-card p-6 mb-6 relative" data-id="v591g0eh">
                    <div className="pulse-halo" data-id="169swn37" />
                    <div
                        className="flex flex-col md:flex-row items-center"
                        data-id="vwb4k5cm"
                    >
                        <div
                            className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-indigo-700 to-purple-700 flex items-center justify-center mb-4 md:mb-0 md:mr-6"
                            data-id="rnj2motw"
                        >
                            <img src={avatar || sampleLogo} alt='profile' className='w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-indigo-700 to-purple-700 flex items-center justify-center md:mb-0 md:mr-6 md:ml-6' />
                            {/* <i className="fas fa-user text-4xl" data-id="lcz4klut" /> */}
                        </div>
                        <div className="text-center md:text-left" data-id="m8yiceee">
                            <h1
                                className="text-3xl font-bold mb-1"
                                id="profile-name"
                                data-id="w81ygwj4"
                            >
                                {userName}
                            </h1>
                            <p
                                className="text-gray-400 mb-3"
                                id="profile-title"
                                data-id="ndgik1sj"
                            >
                                {fullName}
                            </p>
                            <div
                                className="flex justify-center md:justify-start space-x-2"
                                data-id="ujlhmrpx"
                            >
                                <span
                                    className="px-3 py-1 bg-indigo-900 bg-opacity-30 rounded-full text-sm hidden md:block"
                                    data-id="fcqzdti7"
                                >
                                    Nexian
                                </span>
                                <span
                                    className="px-3 py-1 bg-gray-800 rounded-full text-sm hidden md:block"
                                    data-id="8k0iqni4"
                                >
                                    Gamer
                                </span>
                            </div>
                        </div>
                        <div className="flex flex-row md:flex-col mt-3 md:mt-0 md:ml-[45vw] gap-[2vh]">
                            <button
                                className={`${hide1 ? "px-1 py-1 bg-green-700 bg-opacity-30 rounded-xl text-sm cursor-pointer" : "hidden"}`}
                                data-id="fcqzdti7"
                                onClick={friendRequestSend}
                            >
                                <span class="material-symbols-outlined">
                                    person_add
                                </span>
                            </button>
                            <div
                                className={`${hide2 ? "ml-4 px-1 py-1 bg-green-800 rounded-xl text-sm" : "hidden"}`}
                                data-id="8k0iqni4"
                            >
                                <span className='text-lg text-white mr-4'>Already Friends</span>
                            </div>
                            <button
                                className="px-2 py-1 bg-violet-800 rounded-xl text-sm cursor-pointer"
                                data-id="8k0iqni4"
                                onClick={() => {
                                    localStorage.setItem("chatPartner", userId)
                                    localStorage.setItem("chatPartnerUserName", userName)
                                    localStorage.setItem("chatPartnerAvatar", avatar)
                                    navigate(`/chat/${myId}`)
                                }}
                            >
                                <span class="material-symbols-outlined">
                                    chat
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
                {/* Profile Sections */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6" data-id="pp39t8rf">
                    {/* About Section */}
                    <div className="glass-card p-6 md:col-span-2" data-id="juvk5t02">
                        <h2
                            className="text-xl font-bold mb-4 flex items-center"
                            data-id="9tyqwe1v"
                        >
                            <i
                                className="fas fa-info-circle mr-2 gradient-text"
                                data-id="wi2jd255"
                            />
                            About
                        </h2>
                        <p className="text-gray-300 mb-6" id="profile-bio" data-id="krhm2c2s">
                            {about}

                        </p>
                        <div className="grid grid-cols-2 gap-4" data-id="kk5qnyba">

                            <div data-id="p4rzsbhh">
                                <h3 className="text-sm text-gray-500 mb-1" data-id="1spwkq3b">
                                    Joined
                                </h3>
                                <p className="text-gray-300" id="profile-joined" data-id="wg9k5mh8">
                                    {createdIdAt}
                                </p>
                            </div>
                            <div data-id="bb3rtlnw">
                                <h3 className="text-sm text-gray-500 mb-1" data-id="cipalbao">
                                    Connections
                                </h3>
                                <p
                                    className="text-gray-300"
                                    id="profile-connections"
                                    data-id="6y7xliyu"
                                >
                                    {friendsCount}
                                </p>
                            </div>

                        </div>
                    </div>
                    {/* Tags Section */}
                    <div className="glass-card p-6" data-id="69j3x0am">

                        <h2
                            className="text-xl font-bold mb-1 flex items-center"
                            data-id="9tyqwe1v"
                        >
                            <i
                                className="fas fa-info-circle mr-2 gradient-text"
                                data-id="wi2jd255"
                            />
                            Tags
                        </h2>
                        <h3 className='text-sm opacity-40'>Tags That Define This Gamer</h3>

                        <div className="overflow-y-auto flex flex-wrap">
                            {tags.map((tag, index) => (
                                <div key={index} className='px-2 py-1 bg-orange-900 bg-opacity-30 rounded-full text-sm mr-3 w-fit mt-2'>{tag}</div>
                            ))}
                        </div>
                    </div>

                    <div className="glass-card p-6 w-[68vw] md:w-[53vw]" data-id="69j3x0am">
                        <div className='flex'>
                            <h2
                                className="text-xl font-bold mb-1 flex items-center"
                                data-id="9tyqwe1v"
                            >
                                <i
                                    className="fas fa-info-circle mr-2 gradient-text"
                                    data-id="wi2jd255"
                                />
                                Games Played
                            </h2>
                        </div>
                        <div className="overflow-y-auto flex flex-wrap">
                            {personalGames.map(e => {
                                return (
                                    <div className='className={`cursor-pointer rounded-xl p-3 flex flex-col items-center justify-center transition-all duration-200 ease-in-out' key={e.gameId}>
                                        <img src={e.gameLogoUrl} alt={e.gameName} className='h-16 w-16 object-contain mb-2' />
                                        <p className='text-sm text-gray-200 text-center'>{e.gameName}</p>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>

                {/* Gamer Description */}
                <div className="glass-card p-6 mt-6" data-id="r1wzg6ky">
                    <div className="flex">
                        <h2
                            className="text-xl font-bold mb-1 flex items-center"
                            data-id="9tyqwe1v"
                        >
                            Description
                        </h2>
                    </div>
                    <h3 className='text-sm opacity-50 mb-6'>What Makes This Gamer Unique ?</h3>
                    <div className="text-sm whitespace-pre-line">{description}</div>
                </div>

                <div className="glass-card p-6 mt-6" data-id="r1wzg6ky">
                    <div className="flex">
                        <h2
                            className="text-xl font-bold mb-1 flex items-center"
                            data-id="9tyqwe1v"
                        >
                            Achievements
                        </h2>
                    </div>
                    <h3 className='text-sm opacity-50 mb-6'>What Has Been Achieved By This Gamer ?</h3>
                    <div className="text-sm whitespace-pre-line">{achievements}</div>
                </div>

                <div className="mt-5 flex justify-center md:justify-start space-x-2"
                    data-id="ujlhmrpx">
                    {notification && (
                        <div className="fixed bottom-12 left-1/2 transform -translate-x-1/2 z-50 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg text-sm font-bold animate-bounce">
                            {notification}
                        </div>
                    )}

                </div>
            </div>

        </>
    )
}

export default userProfile
