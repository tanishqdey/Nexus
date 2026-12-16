import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import sampleLogo from "./assets/Sample_logo.png"
import guildSampleLogo from "../src/assets/sample_guild_logo.png"
import Sidebar from './sideBar_navigation.jsx'

const guildList = () => {

    const [friends, SetFriends] = useState([])
    const [guilds, SetGuilds] = useState([])
    const [guildName, SetGuildName] = useState("")
    const [selectedFriends, SetSelectedFriends] = useState([])
    const [guildEdit, SetGuildEdit] = useState(false)
    const [guildChanging, SetGuildChanging] = useState(false)
    const [dpChanging, SetDpChanging] = useState(false)
    const [DpEdit, SetDpEdit] = useState(false)
    const [file, setFile] = useState(null)
    const myId = localStorage.getItem("userId")
    const token = localStorage.getItem("accessToken")
    const myUserName = localStorage.getItem("username")
    const avatarUrl = localStorage.getItem("avatarUrl")
    const navigate = useNavigate()

    async function myGuilds() {
            const API_URL = import.meta.env.VITE_Backend_Url;
            const res = await fetch(`${API_URL}/api/guilds/myGuilds`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization : `Bearer ${token}`
                },
                cache: "no-store"
            })

            const data = await res.json()
            // console.log(data.data)
            SetGuilds(data.data)
        }

    useEffect(() => {
        async function fetchFriends() {
            const API_URL = import.meta.env.VITE_Backend_Url;
            const res = await fetch(`${API_URL}/api/friendsList/friends`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization : `Bearer ${token}`
                },
                cache: "no-store"
            })
            const data = await res.json()
            // console.log(data.data)
            SetFriends(data.data)
        }
        fetchFriends()

        myGuilds()
    }, [])

    const handleBtn = () => {
        SetDpChanging(true)
        SetDpEdit(true)
    }

    async function createGuildEdit() {
        SetGuildChanging(true)
        SetGuildEdit(true)
    }

    const handleSelect = (id) => {
        SetSelectedFriends((prev) => {
            if (prev.includes(id)) {
                return selectedFriends.filter(fid => fid !== id)
            }
            else {
                return [...prev, id]
            }
        })
    }

    async function createGuild() {
        const API_URL = import.meta.env.VITE_Backend_Url;
        if (!file) {
            alert("Please select an image first");
            return;
        }
        const formData = new FormData();

        formData.append("guildName", guildName);
        formData.append("members", JSON.stringify(selectedFriends));
        formData.append("guildDp", file);

        const res = await fetch(`${API_URL}/api/guildForm/createGuild`, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`
            },
            body: formData
        });

        SetGuildChanging(false)
        SetGuildEdit(false)

        await myGuilds()
    }

    return (
        <>
            <meta charSet="UTF-8" data-id="lhr46jqz" />
            <meta
                name="viewport"
                content="width=device-width, initial-scale=1.0"
                data-id="ngm8c57s"
            />
            <title data-id="svqp0cr3">NEXUS | Guilds List</title>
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

            <div className="flex-1 ml-20 md:ml-64 p-6 relative" data-id="98kjscl1">
                <div className="text-4xl text white ml-[9vw] md:ml-[8vw] md:ml-[30vw] font-extrabold mb-4 md:mb-[5vh]">Your Guilds</div>

                <div className="w-[80vw] h-[1px] bg-gradient-to-r from-transparent via-purple-500 to-transparent mb-2"></div>
                <button className={friends.length > 1 ? "w-fit px-2 py-1 text-sm bg-orange-800 text-white font-bold ml-[19vw] md:ml-[32vw] rounded-xl mt-6 mb-6 cursor-pointer" : "hidden"} onClick={createGuildEdit}>Create New Guild</button>

                {/* ================= GUILD MODAL ================= */}
                {guildChanging && (
                    <div
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
                        onClick={() => SetGuildChanging(false)}
                    />
                )}

                {guildChanging && (
                    <div
                        className={`glass-card fixed left-1/2 top-1/2 w-[300px] h-fit md:w-[480px] md:h-fit
    -translate-x-1/2 -translate-y-1/2 p-6 transition-all duration-300 z-50 ml-[9vw] md:ml-0
    ${guildEdit ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}`}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <label className="block text-lg mb-3 font-bold ml-[11vw] md:ml-[9vw]">Create New Guild</label>

                        <h4 className="text-sm text-gray-300">Guild Name</h4>
                        <input
                            type="text"
                            className="text-sm md:text-lg text-white font-bold border border-grey-400 pxt-2"
                            placeholder="Enter Guild Name"
                            value={guildName}
                            onChange={e => { SetGuildName(e.target.value) }}
                        />

                        {/* BUTTON FIXED */}
                        <div className="flex mt-2">
                            <button
                                className="px-2 py-1 bg-red-900 bg-opacity-30 rounded-full text-xs md:text-sm cursor-pointer"
                                onClick={handleBtn}
                            >
                                Choose Guild Logo
                            </button>
                        </div>

                        <h4 className="text-sm text-gray-300 mt-3">Choose Members</h4>

                        {friends.map((e) => (
                            <div key={e._id} className="glass-card px-1 py-1 h-fit md:p-1 mb-3 relative">
                                <div className="pulse-halo" />

                                <div className="flex flex-row justify-between p-1 border-t border-gray-800 mt-auto" data-id="6nvqvu9o">
                                    <div className="flex items-center" data-id="6sfs4kmk">
                                        <div
                                            className="w-8 h-5 rounded-full bg-gradient-to-br from-indigo-700 to-purple-700 flex items-center justify-center"
                                            data-id="deqha12s"
                                        >
                                            <img src={e.avatar || sampleLogo} alt='profile' onError={(e) => (e.target.src = sampleLogo)} className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-700 to-purple-700 flex items-center justify-center" />
                                            {/* <i className="fas fa-user text-lg" data-id="osuzp04r" /> */}
                                        </div>
                                        <div className="ml-3" data-id="tqtbhjaj">
                                            <p className="font-medium" data-id="xs8iq1ac">
                                                {e.userName}
                                            </p>
                                        </div>
                                    </div>

                                    <input
                                        type="checkbox"
                                        className="h-4 w-4 rounded bg-gray-800 border-gray-700 text-indigo-600"
                                        onChange={() => handleSelect(e._id)}
                                    />
                                </div>
                            </div>
                        ))}

                        <button
                            className="mt-4 px-3 py-1 bg-indigo-900 bg-opacity-30 rounded-full text-sm cursor-pointer ml-[7vw] md:ml-[8vw]"
                            onClick={createGuild}
                        >
                            Create Guild
                        </button>

                        <button
                            className="px-3 py-1 bg-gray-700 rounded-full text-sm ml-3 cursor-pointer"
                            onClick={() => SetGuildChanging(false)}
                        >
                            Cancel
                        </button>
                    </div>
                )}

                {/* ================= DP MODAL ================= */}
                {dpChanging && (
                    <div
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-60"
                        onClick={() => SetDpChanging(false)}
                    />
                )}

                {dpChanging && (
                    <div
                        className={`glass-card fixed left-1/2 top-1/2 w-[300px] md:w-[480px] h-[160px]
    -translate-x-1/2 -translate-y-1/2 p-6 transition-all duration-300 z-70
    ${DpEdit ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}`}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <label className="block text-sm mb-3">Choose Guild Logo</label>

                        <input
                            type="file"
                            onChange={(e) => setFile(e.target.files[0])}
                            className="block w-full text-sm text-gray-300
      file:mr-4 file:py-2 file:px-4
      file:rounded-full file:border-0
      file:text-sm file:bg-indigo-900 file:bg-opacity-30
      cursor-pointer"
                        />

                        <div className="flex gap-5 mt-3 ml-10">
                            <button
                                className="px-3 py-1 bg-indigo-600 rounded-xl"
                                onClick={() => SetDpChanging(false)}
                            >
                                Save
                            </button>

                            <button
                                className="px-3 py-1 bg-gray-600 rounded-xl"
                                onClick={() => {
                                    setFile(null);   // optional reset
                                    SetDpChanging(false);
                                }}
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                )}

                {guilds?.length === 0 && (
                    <div className="glass-card p-8 text-center mb-8 md:mt-10">
                        <h3 className="text-xl gradient-text mb-2 font-bold">No Guilds yet</h3>
                        <p className="text-gray-400">
                            Explore the community, socialize with fellow gamers, and build real friendships along the way.
                            Build guilds with your friends .
                        </p>
                    </div>
                )}

                {guilds?.map(e => (
                    <div key={e._id} className="glass-card px-3 py-2 md:p-6 mb-6 relative" data-id="v591g0eh">
                        <div className="pulse-halo" data-id="169swn37" />

                        <div className='flex flex-col md:flex-row md:gap-[25vw] items-center justify-between'>

                            <div
                                className="flex flex-row items-center"
                                data-id="vwb4k5cm"
                            >

                                <div
                                    className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-indigo-700 to-purple-700 flex items-center justify-center mb-4 md:mb-0 md:mr-6"
                                    data-id="rnj2motw"
                                >
                                    <img
                                        src={e.guildLogo.url || guildSampleLogo}
                                        alt='profile'
                                        className='w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-indigo-700 to-purple-700 flex items-center justify-center md:mb-0 md:mr-6 md:ml-6'
                                    />
                                </div>

                                <div className="flex flex-col text-left" data-id="m8yiceee">

                                    <div className="flex flex-col mt-7 ml-3">
                                        <h1
                                            className="text-xl md:text-3xl font-bold mb-1"
                                            id="profile-name"
                                            data-id="w81ygwj4"
                                        >
                                            {e.guildName}
                                        </h1>
                                        <div
                                            className="text-xs md:text-sm font-bold-sm mb-1 text-yellow-500"
                                            id="profile-name"
                                            data-id="w81ygwj4"
                                        >
                                            {`Creator : ${e.creator.userName}`}
                                        </div>
                                        <button className="w-fit bg-green-800 px-2 border border-black rounded-xl mt-3 text-sm cursor-pointer" onClick={()=>{
                                            localStorage.setItem("guildId",e._id)
                                            navigate(`/guildData/${e._id}`)
                                        }}>View Guild</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}



            </div>

        </>
    )
}

export default guildList
