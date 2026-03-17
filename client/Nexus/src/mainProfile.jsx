import { useState, useEffect } from 'react'
import sampleLogo from "../src/assets/Sample_logo.png"
import Sidebar from './sideBar_navigation.jsx'

const mainProfile = () => {

    const userId = localStorage.getItem("userId")
    const token = localStorage.getItem("accessToken")
    const myUserName = localStorage.getItem("username")
    const avatarUrl = localStorage.getItem("avatarUrl")

    const [userName, SetUserName] = useState()
    const [fullName, SetFullName] = useState()
    const [about, SetAbout] = useState("")
    const [updatedAbout, SetUpdatedAbout] = useState("")
    const [aboutChanging, SetAboutChanging] = useState(false)
    const [aboutEdit, SetAboutEdit] = useState(false)
    const [createdAt, SetCreatedAt] = useState()
    const [dpChanging, SetDpChanging] = useState(false)
    const [DpEdit, SetDpEdit] = useState(false)
    const [file, setFile] = useState(null);
    const [imageUrl, setImageUrl] = useState("")
    const [tagsChanging, SetTagsChanging] = useState(false)
    const [tagsEdit, SetTagsEdit] = useState(false)
    const [newTag, SetNewTag] = useState("")
    const [tags, SetTags] = useState([])
    const [description, SetDescription] = useState("")
    const [updatedDescription, SetUpdatedDescription] = useState("")
    const [descEdit, SetDescEdit] = useState(false)
    const [descChanging, SetDescChanging] = useState(false)
    const [friendsCount, SetFriendsCount] = useState(0)
    const [games, SetGames] = useState([])
    const [selectedGames, SetSelectedGames] = useState([])
    const [personalGames, SetPersonalGames] = useState([])
    const [glEdit, SetGlEdit] = useState(false)
    const [glChanging, SetGlChanging] = useState(false)
    const [achievements, SetAchievements] = useState("")
    const [updatedAchievements, SetUpdatedAchievements] = useState("")
    const [achChanging, SetAchChanging] = useState(false)
    const [achEdit, SetAchEdit] = useState(false)

    //console.log(friendsCount)



    useEffect(() => {

        async function fetchData() {
            const userData = {
                userName,
                fullName,
                about,
                createdAt
            }


            const API_URL = import.meta.env.VITE_SERVER_PORT;


            const res = await fetch(`http://localhost:${API_URL}/api/profile/${userId}`, {
                method: "POST",
                headers: {
                    "content-type": "application/json",
                },
                body: JSON.stringify(userData)
            })

            const data = await res.json()
            //console.log(data)
            SetUserName(data.data.userName)
            localStorage.setItem("username", data.data.userName)
            SetFullName(data.data.fullName)
            if (data.data.about != null) {
                SetAbout(data.data.about)
            }
            else {
                SetAbout("User despcription not available !")
            }
            SetCreatedAt(data.data.createdAt)
            setImageUrl(data.data.avatar?.url)
            localStorage.setItem("avatarUrl", data.data.avatar?.url)
            SetTags(data.data.tags)
            SetDescription(data.data.description)
            SetFriendsCount(data.data.friendsCount)
            //console.log("fc :", data.data)
            SetAchievements(data.data.achievements)
        }

        fetchData()

    }, [])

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

    const handleEdit = () => {
        SetAboutChanging(true)
        SetAboutEdit(true)
        SetAbout(" ")

    }

    async function updateAbout() {

        const API_URL = import.meta.env.VITE_SERVER_PORT;

        const updated = await fetch(`http://localhost:${API_URL}/api/about/${userId}/updateAbout`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                updatedAbout: updatedAbout
            }),
        });

        SetAboutEdit(false)
        SetAboutChanging(false)
        SetAbout(updatedAbout)
    }
    //console.log(userName)
    //console.log(fullName)

    const handleBtn = () => {
        SetDpChanging(true)
        SetDpEdit(true)
        console.log("btn clicked")
    }

    async function updateDP() {
        if (!file) {
            alert("Please select an image first");
            return;
        }

        const formData = new FormData();
        formData.append("image", file);

        const API_URL = import.meta.env.VITE_SERVER_PORT;

        const res = await fetch(
            `http://localhost:${API_URL}/api/dp/${userId}/update-dp`,
            {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: formData,
            }
        );

        if (!res.ok) {
            const errorText = await res.text();
            console.error("Upload failed:", errorText);
            return;
        }

        const data = await res.json();
        setImageUrl(data.data.url);
        SetDpChanging(false);
    }

    async function createTag() {
        SetTagsChanging(true)
        SetTagsEdit(true)
    }

    async function addingNewTag() {
        const API_URL = import.meta.env.VITE_SERVER_PORT;

        const res = await fetch(
            `http://localhost:${API_URL}/api/tags/${userId}/newTags`,
            {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ newTag })
            }
        )
        if (!res.ok) {
            const errorText = await res.text();
            console.error("Problem occured : ", errorText);
            return;
        }
        SetTagsChanging(false)
        SetTagsEdit(false)
        SetTags(prevTags => [...prevTags, newTag])
        SetNewTag("")

    }

    async function editDesc() {
        SetDescChanging(true)
        SetDescEdit(true)
    }

    async function updateDesc() {
        const API_URL = import.meta.env.VITE_SERVER_PORT;

        const res = await fetch(
            `http://localhost:${API_URL}/api/desc/${userId}/updateDesc`,
            {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ updatedDescription })
            }
        )
        if (!res.ok) {
            const errorText = await res.text();
            console.error("Problem occured : ", errorText);
            return;
        }
        SetDescChanging(false)
        SetDescEdit(false)
        SetDescription(updatedDescription)
        SetUpdatedDescription("")
    }

    useEffect(() => {
        async function getAllGames() {
            const API_URL = import.meta.env.VITE_SERVER_PORT;

            const res = await fetch(`http://localhost:${API_URL}/api/fetchGList/allGames`, {
                method: "GET"
            });
            const data = await res.json()
            console.log(data)
            SetGames(data.data)
        }
        getAllGames()

        async function personalGl() {
            const API_URL = import.meta.env.VITE_SERVER_PORT;

            const res = await fetch(
                `http://localhost:${API_URL}/api/personalgl/${userId}/fetchPGL`,
                {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json"
                    }
                }
            )
            const data = await res.json()
            console.log(data)
            SetPersonalGames(data.data)
        }
        personalGl()
    }, [])

    async function GamesList() {
        SetGlChanging(true)
        SetGlEdit(true)

        // preload already selected games (so that toggleGame function works)
        const existingGameIds = personalGames.map(g => g.gameId)
        SetSelectedGames(existingGameIds)
    }

    const toggleGame = (gameId) => {
        SetSelectedGames(prev => prev.includes(gameId) ? prev.filter(id => id !== gameId) : [...prev, gameId])
    }

    async function savingGames() {

        //console.log("sending",selectedGames)
        const API_URL = import.meta.env.VITE_SERVER_PORT;

        const res = await fetch(
            `http://localhost:${API_URL}/api/saveGames/${userId}/personalGl`,
            {
                method: "PUT",
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ savedGames: selectedGames })
            }
        )

        SetGlChanging(false)
        SetGlEdit(false)
        //console.log(selectedGames)

        // Refresh personal games (no extra reload needed, does automatically)
        const res2 = await fetch(
            `http://localhost:${API_URL}/api/personalgl/${userId}/fetchPGL`,
            {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        )

        const data = await res2.json()
        SetPersonalGames(data.data)

    }

    async function editAch() {
        SetAchEdit(true)
        SetAchChanging(true)
    }

    async function updateAch() {
        const API_URL = import.meta.env.VITE_SERVER_PORT;

        const res = await fetch(
            `http://localhost:${API_URL}/api/ach/${userId}/updateAch`,
            {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ updatedAch: updatedAchievements })
            }
        )
        if (!res.ok) {
            const errorText = await res.text();
            console.error("Problem occured : ", errorText);
            return;
        }
        SetAchChanging(false)
        SetAchEdit(false)
        SetAchievements(updatedAchievements)
        SetUpdatedAchievements("")
    }



    return (
        <>


            <meta charSet="UTF-8" data-id="lhr46jqz" />
            <meta
                name="viewport"
                content="width=device-width, initial-scale=1.0"
                data-id="ngm8c57s"
            />
            <title data-id="svqp0cr3">NEXUS | Your Profile</title>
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
                    myId={userId}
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
                            <img src={imageUrl || sampleLogo} alt='profile' className='w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-indigo-700 to-purple-700 flex items-center justify-center md:mb-0 md:mr-6 md:ml-6' />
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
                                className="flex justify-center space-x-2"
                                data-id="ujlhmrpx"
                            >
                                <span
                                    className="px-3 py-1 bg-purple-900 bg-opacity-30 rounded-full text-sm h-8 hidden md:block"
                                    data-id="fcqzdti7"
                                >
                                    Nexian
                                </span>
                                <span
                                    className="px-3 py-1 bg-indigo-800 rounded-full text-sm h-8 hidden md:block"
                                    data-id="8k0iqni4"
                                >
                                    Gamer
                                </span>
                                <button className='px-3 py-1 bg-red-900 bg-opacity-30 rounded-full text-xs md:text-sm ml-[4vw] md:ml-[42vw] cursor-pointer z-10' onClick={handleBtn}>Change Profile Picture</button>
                            </div>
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
                        <button className="px-3 py-1 bg-green-900 bg-opacity-30 rounded-full text-sm cursor-pointer" data-id="fcqzdti7" onClick={handleEdit}>Edit About</button>
                        <div className="grid grid-cols-2 gap-4" data-id="kk5qnyba">

                            <div data-id="p4rzsbhh">
                                <h3 className="text-sm text-gray-500 mb-1 mt-4" data-id="1spwkq3b">
                                    Joined
                                </h3>
                                <p className="text-gray-300 text-xs md:test-sm" id="profile-joined" data-id="wg9k5mh8">
                                    {createdIdAt}
                                </p>
                            </div>
                            <div data-id="bb3rtlnw">
                                <h3 className="text-sm text-gray-500 mb-1 mt-4 ml-2" data-id="cipalbao">
                                    Friends
                                </h3>
                                <p
                                    className="text-gray-300 text-xs md:text-sm ml-3"
                                    id="profile-connections"
                                    data-id="6y7xliyu"
                                >
                                    {friendsCount}
                                </p>
                            </div>

                        </div>
                    </div>

                    {/* BACKDROP BLUR */}
                    {aboutChanging && (
                        <div
                            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
                            onClick={() => SetAboutChanging(false)}
                        />
                    )}
                    {aboutChanging && (
                        <div
                            className={`glass-card absolute left-1/2 top-1/6 md:top-1/4 w-[300px] h-[200px] md:w-[480px] md:h-[280px]
    -translate-x-1/2 -translate-y-1/2 p-6 transition-all duration-300 z-50
    ${aboutEdit ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}`}
                        >
                            <label className="block text-sm mb-3">Write New About</label>

                            <textarea
                                type="text"
                                value={updatedAbout}
                                className="w-full h-32 resize-none overflow-y-auto overflow-x-hidden
  bg-transparent border border-gray-600 rounded-md p-3 text-gray-200
  focus:outline-none focus:ring-2 focus:ring-indigo-600"
                                onChange={(e) => { SetUpdatedAbout(e.target.value) }}
                            />

                            <button
                                className="mt-6 px-3 py-1 bg-indigo-900 bg-opacity-30 rounded-full text-sm ml-[5vw]"
                                onClick={updateAbout}
                            >
                                Update About
                            </button>
                            <button
                                className="px-3 py-1 bg-gray-700 rounded-full text-sm ml-3"
                                onClick={() => SetAboutChanging(false)}
                            >
                                Cancel
                            </button>
                        </div>
                    )}

                    {/* BACKDROP BLUR */}
                    {dpChanging && (
                        <div
                            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
                            onClick={() => SetDpChanging(false)}
                        />
                    )}

                    {dpChanging && (
                        <div
                            className={`glass-card absolute left-1/2 top-1/4 w-[480px] h-[160px]
    -translate-x-1/2 -translate-y-1/2 p-6 transition-all duration-300 z-50
    ${DpEdit ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}`}
                        >
                            <label className="block text-sm mb-3">Choose New DP</label>

                            <input
                                type="file"
                                onChange={(e) => setFile(e.target.files[0])}
                                className="block w-full text-sm text-gray-300
      file:mr-4 file:py-2 file:px-4
      file:rounded-full file:border-0
      file:text-sm file:bg-indigo-900 file:bg-opacity-30
      cursor-pointer"
                            />

                            <button
                                type='button'
                                className="mt-6 px-3 py-1 bg-indigo-900 bg-opacity-30 rounded-full text-sm ml-[5vw]"
                                onClick={updateDP}
                            >
                                Update Profile Picture
                            </button>
                            <button
                                className="px-3 py-1 bg-gray-700 rounded-full text-sm ml-3"
                                onClick={() => SetDpChanging(false)}
                            >
                                Cancel
                            </button>
                        </div>
                    )}


                    {/* Tags Section */}
                    <div className="glass-card p-6" data-id="69j3x0am">
                        <div className='flex'>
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
                            <button className='border border-black rounded-2xl bg-green-900 py-1 px-3 text-sm mt-3 ml-6 mb-4 cursor-pointer' onClick={createTag}>Create Tag</button>
                        </div>
                        <h3 className='text-sm opacity-40'>Create Tags That Define You As A Gamer</h3>

                        <div className="overflow-y-auto flex flex-wrap">
                            {tags.map((tag, index) => (
                                <div key={index} className='px-2 py-1 bg-orange-900 bg-opacity-30 rounded-full text-sm mr-3 w-fit mt-2'>{tag}</div>
                            ))}
                        </div>
                    </div>

                    {/* BACKDROP BLUR */}
                    {tagsChanging && (
                        <div
                            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
                            onClick={() => SetTagsChanging(false)}
                        />
                    )}
                    {tagsChanging && (
                        <div
                            className={`glass-card absolute left-1/2 top-1/6 w-[300px] h-[200px] md:top-1/4 md:w-[480px] md:h-[280px]
    -translate-x-1/2 -translate-y-1/2 p-6 transition-all duration-300 z-50
    ${tagsEdit ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}`}
                        >
                            <label className="block text-sm mb-3">Create New Tag</label>

                            <textarea
                                type="text"
                                value={newTag}
                                className="w-full h-32 resize-none overflow-y-auto overflow-x-hidden
  bg-transparent border border-gray-600 rounded-md p-3 text-gray-200
  focus:outline-none focus:ring-2 focus:ring-indigo-600"
                                onChange={(e) => { SetNewTag(e.target.value) }}
                            />

                            <button
                                className="mt-6 px-3 py-1 bg-indigo-900 bg-opacity-30 rounded-full text-sm ml-[5vw]"
                                onClick={addingNewTag}
                            >
                                Add New Tag
                            </button>
                            <button
                                className="px-3 py-1 bg-gray-700 rounded-full text-sm ml-3"
                                onClick={() => SetTagsChanging(false)}
                            >
                                Cancel
                            </button>
                        </div>
                    )}

                    {/* BACKDROP BLUR */}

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
                            <button className='border border-black rounded-2xl bg-green-900 py-1 px-3 text-sm mt-3 ml-6 mb-4 cursor-pointer' onClick={GamesList}>Select Games</button>
                        </div>
                        <h3 className='text-sm opacity-40'>Select Games You Played</h3>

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

                    {/* BACKDROP BLUR */}
                    {glChanging && (
                        <div
                            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
                            onClick={() => SetGlChanging(false)}
                        />
                    )}
                    {glChanging && (
                        <div
                            className={`glass-card absolute left-1/2 top-1/3 w-[300px] h-[45vh] md:top-1/4 md:w-[60vw] md:h-[55vh]
    -translate-x-1/2 -translate-y-1/2 p-6 transition-all duration-300 z-50
    ${glEdit ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}`}
                        >
                            <label className="block text-sm mb-4 ml-7">Select Games You Played</label>

                            <div
                                value={games}
                                className="w-full h-[30vh] resize-none overflow-y-auto overflow-x-hidden
  bg-transparent border border-gray-600 rounded-md p-3 text-gray-200
  focus:outline-none focus:ring-2 focus:ring-indigo-600"
                                onChange={(e) => { SetGames(e.target.value) }}
                            >
                                <div className='flex flex-wrap gap-3'>
                                    {games.map(e => {
                                        const isSelected = selectedGames.includes(e.gameId)
                                        return (

                                            <div key={e.gameId} onClick={() => toggleGame(e.gameId)} className={`flex w-[90px] h-[75px] md:h-[70px] md:w-[80px] flex-col cursor-pointer rounded-xl items-center justify-center transition-all duration-200 ease-in-out border-2
          ${isSelected ? "border-cyan-300 bg-cyan-600 shadow-lg shadow-cyan-500/40 scale-105" : "border-transparent hover:border-gray-500 hover:scale-105"}`}>
                                                <img src={e.gameLogoUrl} alt={e.gameName} className="w-[20vw] h-[13vh] md:h-[8vh] md:w-[10vw] object-contain mb-2 hover:scale-110" />
                                                {/* <p className='text-xs text-gray-200 text-center'>{e.gameName}</p> */}
                                            </div>

                                        )
                                    })}
                                </div>
                            </div>

                            <button
                                className="mt-6 px-3 py-1 bg-indigo-900 bg-opacity-30 rounded-full text-sm ml-[12vw] md:ml-[23vw]"
                                onClick={savingGames}
                            >
                                Save
                            </button>
                            <button
                                className="px-3 py-1 bg-gray-700 rounded-full text-sm ml-3"
                                onClick={() => SetGlChanging(false)}
                            >
                                Cancel
                            </button>
                        </div>

                    )}

                    {/* BACKDROP BLUR */}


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
                        <button className='border border-black rounded-2xl bg-green-900 py-1 px-3 text-xs md:text-sm mt-3 ml-6 mb-4 cursor-pointer' onClick={editDesc}>Edit Description</button>
                    </div>
                    <h3 className='text-xs opacity-50 mb-6'>What Makes You A Unique Gamer ?</h3>
                    <div className="text-sm whitespace-pre-line">{description}</div>
                </div>
                {/* BACKDROP BLUR */}
                {descChanging && (
                    <div
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
                        onClick={() => SetDescChanging(false)}
                    />
                )}
                {descChanging && (
                    <div
                        className={`glass-card absolute left-1/2 top-1/2 w-[300px] h-[50vh] md:w-[480px] md:h-[70vh]
    -translate-x-1/2 -translate-y-1/2 p-6 transition-all duration-300 z-50
    ${descEdit ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}`}
                    >
                        <label className="block text-sm mb-3">Write New Description</label>

                        <textarea
                            type="text"
                            value={updatedDescription}
                            className="w-full h-[30vh] md:h-[50vh] resize-none overflow-y-auto overflow-x-hidden
  bg-transparent border border-gray-600 rounded-md p-3 text-gray-200
  focus:outline-none focus:ring-2 focus:ring-indigo-600"
                            onChange={(e) => { SetUpdatedDescription(e.target.value) }}
                        />

                        <button
                            className="mt-6 px-3 py-1 bg-indigo-900 bg-opacity-30 rounded-full text-sm md:ml-[5vw]"
                            onClick={updateDesc}
                        >
                            Update Description
                        </button>
                        <button
                            className="px-3 py-1 bg-gray-700 rounded-full text-sm ml-3"
                            onClick={() => SetDescChanging(false)}
                        >
                            Cancel
                        </button>
                    </div>
                )}

                {/* BACKDROP BLUR */}


                {/* Gamer Achievements */}
                <div className="glass-card p-6 mt-6" data-id="r1wzg6ky">
                    <div className="flex">
                        <h2
                            className="text-xl font-bold mb-1 flex items-center"
                            data-id="9tyqwe1v"
                        >
                            Achievements
                        </h2>
                        <button className='border border-black rounded-2xl bg-green-900 py-1 px-3 text-xs md:text-sm mt-3 ml-2 md:ml-6 mb-4 cursor-pointer' onClick={editAch}>Edit Achievements</button>
                    </div>
                    <h3 className='text-sm opacity-50 mb-6'>What Have You Achieved As A Gamer ?</h3>
                    <div className="text-sm whitespace-pre-line">{achievements}</div>
                </div>
                {/* BACKDROP BLUR */}
                {achChanging && (
                    <div
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
                        onClick={() => SetAchChanging(false)}
                    />
                )}
                {achChanging && (
                    <div
                        className={`glass-card absolute left-1/2 top-3/4 w-[300px] h-[50vh] md:w-[480px] md:h-[70vh]
    -translate-x-1/2 -translate-y-1/2 p-6 transition-all duration-300 z-50
    ${achEdit ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}`}
                    >
                        <label className="block text-sm mb-3">Write New Achievements</label>

                        <textarea
                            type="text"
                            value={updatedAchievements}
                            className="w-full h-[30vh] md:h-[50vh] resize-none overflow-y-auto overflow-x-hidden
  bg-transparent border border-gray-600 rounded-md p-3 text-gray-200
  focus:outline-none focus:ring-2 focus:ring-indigo-600"
                            onChange={(e) => { SetUpdatedAchievements(e.target.value) }}
                        />

                        <button
                            className="mt-6 px-3 py-1 bg-indigo-900 bg-opacity-30 rounded-full text-xs md:text-sm md:ml-[5vw]"
                            onClick={updateAch}
                        >
                            Update Achievements
                        </button>
                        <button
                            className="px-3 py-1 bg-gray-700 rounded-full text-sm ml-3"
                            onClick={() => SetAchChanging(false)}
                        >
                            Cancel
                        </button>
                    </div>
                )}

                {/* BACKDROP BLUR */}


            </div>
        </>


    )
}

export default mainProfile
