import { useState, useEffect } from 'react'
import sampleLogo from "../src/assets/Sample_logo.png"
import Sidebar from './sideBar_navigation.jsx'

const mainProfile = () => {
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


            const API_URL = import.meta.env.VITE_Backend_Url;


            const res = await fetch(`${API_URL}/api/profile/me`, {
                method: "POST",
                headers: {
                    "content-type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(userData)
            })

            const data = await res.json()
            console.log(data)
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

        const API_URL = import.meta.env.VITE_Backend_Url;

        const updated = await fetch(`${API_URL}/api/about/updateAbout`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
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
        // console.log("btn clicked")
    }

    async function updateDP() {
        if (!file) {
            alert("Please select an image first");
            return;
        }

        const formData = new FormData();
        formData.append("image", file);

        const API_URL = import.meta.env.VITE_Backend_Url;

        const res = await fetch(
            `${API_URL}/api/dp/update-dp`,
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
        const API_URL = import.meta.env.VITE_Backend_Url;

        const res = await fetch(
            `${API_URL}/api/tags/newTags`,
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
        const API_URL = import.meta.env.VITE_Backend_Url;

        const res = await fetch(
            `${API_URL}/api/desc/updateDesc`,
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
            const API_URL = import.meta.env.VITE_Backend_Url;

            const res = await fetch(`${API_URL}/api/fetchGList/allGames`, {
                method: "GET"
            });
            const data = await res.json()
            // console.log(data)
            SetGames(data.data)
        }
        getAllGames()

        async function personalGl() {
            const API_URL = import.meta.env.VITE_Backend_Url;

            const res = await fetch(
                `${API_URL}/api/personalgl/fetchPGL`,
                {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json"
                    }
                }
            )
            const data = await res.json()
            // console.log(data)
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
        const API_URL = import.meta.env.VITE_Backend_Url;

        const res = await fetch(
            `${API_URL}/api/saveGames/personalGl`,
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
            `${API_URL}/api/personalgl/fetchPGL`,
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
        const API_URL = import.meta.env.VITE_Backend_Url;

        const res = await fetch(
            `${API_URL}/api/ach/updateAch`,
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
                    // myId={userId}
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
                                <button className='px-3 py-1 bg-red-900 bg-opacity-30 rounded-full text-xs md:text-sm ml-[4vw] md:ml-[43vw] cursor-pointer z-10' onClick={handleBtn}>Change Profile Picture</button>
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
                            <i className="fas fa-circle-info mr-2 gradient-text"></i>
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


                    {/* PROFILE PICTURE MODAL */}
                    {dpChanging && (
                        <div
                            className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-md"
                            onClick={() => SetDpChanging(false)}
                        />
                    )}

                    {dpChanging && (
                        <div className={`fixed inset-0 z-[70] flex items-center justify-center p-4
        transition-all duration-300
        ${DpEdit ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}`}>

                            <div
                                onClick={(e) => e.stopPropagation()}
                                className="w-full max-w-md rounded-2xl border border-white/10
            bg-[#141417] shadow-2xl shadow-black/50 p-6 md:p-7">

                                {/* Header */}
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="h-11 w-11 rounded-xl bg-purple-600/15
                    border border-purple-500/20 flex items-center justify-center">
                                        <i className="fas fa-camera text-purple-400 text-lg"></i>
                                    </div>

                                    <div>
                                        <h2 className="text-lg font-semibold text-white">
                                            Update Profile Picture
                                        </h2>
                                        <p className="text-xs text-gray-500 mt-1">
                                            Choose a new image for your NEXUS profile.
                                        </p>
                                    </div>
                                </div>

                                {/* Upload Area */}
                                <div className="border border-dashed border-white/15
                hover:border-purple-500/50 rounded-xl p-6
                bg-[#0c0c0f] transition-all duration-200">

                                    <div className="flex flex-col items-center text-center gap-3">

                                        <div className="h-14 w-14 rounded-full
                        bg-purple-600/10 border border-purple-500/20
                        flex items-center justify-center">
                                            <i className="fas fa-cloud-arrow-up
                            text-purple-400 text-xl"></i>
                                        </div>

                                        <div>
                                            <p className="text-sm font-medium text-gray-200">
                                                Upload your profile image
                                            </p>
                                            <p className="text-xs text-gray-500 mt-1">
                                                Select an image from your device
                                            </p>
                                        </div>

                                        <input
                                            type="file"
                                            onChange={(e) => setFile(e.target.files[0])}
                                            className="block w-full text-xs text-gray-400
                        file:mr-3 file:px-4 file:py-2.5
                        file:rounded-lg file:border-0
                        file:bg-purple-600/15 file:text-purple-300
                        file:font-medium file:cursor-pointer
                        hover:file:bg-purple-600/25
                        file:transition-all cursor-pointer"
                                        />

                                    </div>
                                </div>

                                {/* Footer */}
                                <div className="flex items-center justify-end gap-3 mt-7">

                                    <button
                                        className="px-5 py-2.5 rounded-xl text-sm font-medium
                    text-gray-400 bg-white/5 hover:bg-white/10
                    hover:text-white transition-all"
                                        onClick={() => SetDpChanging(false)}
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        className="px-5 py-2.5 rounded-xl text-sm font-semibold
                    bg-purple-600 hover:bg-purple-500 text-white
                    shadow-lg shadow-purple-900/20 transition-all"
                                        onClick={updateDP}
                                    >
                                        <i className="fas fa-upload mr-2"></i>
                                        Update Picture
                                    </button>

                                </div>

                            </div>
                        </div>
                    )}


                    {/* Tags Section */}
                    <div className="glass-card p-6" data-id="69j3x0am">
                        <div className='flex'>
                            <h2
                                className="text-xl font-bold mb-1 flex items-center"
                                data-id="9tyqwe1v"
                            >
                                <i className="fas fa-tags mr-2 gradient-text"></i>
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

                    {/* TAG MODAL */}
                    {tagsChanging && (
                        <div
                            className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-md"
                            onClick={() => SetTagsChanging(false)}
                        />
                    )}

                    {tagsChanging && (
                        <div className={`fixed inset-0 z-[70] flex items-center justify-center p-4
        transition-all duration-300
        ${tagsEdit ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}`}>

                            <div
                                onClick={(e) => e.stopPropagation()}
                                className="w-full max-w-md rounded-2xl border border-white/10
            bg-[#141417] shadow-2xl shadow-black/50 p-6 md:p-7">

                                {/* Header */}
                                <div className="flex items-start gap-3 mb-6">
                                    <div className="h-11 w-11 rounded-xl bg-purple-600/15
                    border border-purple-500/20 flex items-center justify-center">
                                        <i className="fas fa-tags text-purple-400 text-lg"></i>
                                    </div>

                                    <div>
                                        <h2 className="text-lg font-semibold text-white">
                                            Create New Tag
                                        </h2>
                                        <p className="text-xs text-gray-500 mt-1">
                                            Add a tag that represents your gaming identity.
                                        </p>
                                    </div>
                                </div>

                                {/* Input */}
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Tag name
                                </label>

                                <textarea
                                    type="text"
                                    value={newTag}
                                    placeholder="e.g. Competitive Player, Short-Gunner..."
                                    className="w-full h-28 resize-none rounded-xl
                bg-[#0c0c0f] border border-white/10
                p-4 text-sm text-gray-200 placeholder:text-gray-600
                outline-none transition-all duration-200
                focus:border-purple-500/60 focus:ring-2 focus:ring-purple-500/10"
                                    onChange={(e) => { SetNewTag(e.target.value) }}
                                />

                                <p className="text-xs text-gray-600 mt-2">
                                    Choose something that describes your personality or playstyle.
                                </p>

                                {/* Actions */}
                                <div className="flex items-center justify-end gap-3 mt-7">
                                    <button
                                        className="px-5 py-2.5 rounded-xl text-sm font-medium
                    text-gray-400 bg-white/5 hover:bg-white/10
                    hover:text-white transition-all"
                                        onClick={() => SetTagsChanging(false)}
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        className="px-5 py-2.5 rounded-xl text-sm font-semibold
                    bg-purple-600 hover:bg-purple-500 text-white
                    shadow-lg shadow-purple-900/20 transition-all"
                                        onClick={addingNewTag}
                                    >
                                        <i className="fas fa-plus mr-2"></i>
                                        Add Tag
                                    </button>
                                </div>

                            </div>
                        </div>
                    )}

                    {/* BACKDROP BLUR */}

                    <div className="glass-card p-6 w-[68vw] md:w-[53vw]" data-id="69j3x0am">
                        <div className='flex'>
                            <h2
                                className="text-xl font-bold mb-1 flex items-center"
                                data-id="9tyqwe1v"
                            >
                                <i className="fas fa-gamepad mr-2 gradient-text"></i>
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

                    {/* GAMES MODAL */}
                    {glChanging && (
                        <div
                            className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-md"
                            onClick={() => SetGlChanging(false)}
                        />
                    )}

                    {glChanging && (
                        <div className={`fixed inset-0 z-[70] flex items-center justify-center p-3 md:p-6
        transition-all duration-300
        ${glEdit ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}`}>

                            <div
                                onClick={(e) => e.stopPropagation()}
                                className="w-full max-w-5xl max-h-[90vh] flex flex-col
            rounded-2xl border border-white/10 bg-[#141417]
            shadow-2xl shadow-black/50 overflow-hidden">

                                {/* Header */}
                                <div className="px-5 py-5 md:px-7 border-b border-white/10
                flex items-center justify-between gap-4">

                                    <div className="flex items-center gap-3">
                                        <div className="h-11 w-11 rounded-xl bg-purple-600/15
                        border border-purple-500/20 flex items-center justify-center">
                                            <i className="fas fa-gamepad text-purple-400 text-lg"></i>
                                        </div>

                                        <div>
                                            <h2 className="text-lg font-semibold text-white">
                                                Your Games
                                            </h2>
                                            <p className="text-xs text-gray-500 mt-1">
                                                Select the games you currently play.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="text-xs text-gray-500 hidden sm:block">
                                        Click to select or deselect
                                    </div>
                                </div>

                                {/* Game Grid */}
                                <div
                                    value={games}
                                    onChange={(e) => { SetGames(e.target.value) }}
                                    className="flex-1 min-h-0 overflow-y-auto p-4 md:p-6
                custom-scrollbar"
                                >
                                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3 md:gap-4">

                                        {games.map(e => {
                                            const isSelected = selectedGames.includes(e.gameId)

                                            return (
                                                <div
                                                    key={e.gameId}
                                                    onClick={() => toggleGame(e.gameId)}
                                                    className={`group relative aspect-square rounded-xl
                                border cursor-pointer flex flex-col items-center
                                justify-center gap-2 p-2 transition-all duration-200
                                ${isSelected
                                                            ? "border-purple-500 bg-purple-600/15 shadow-md shadow-purple-900/20"
                                                            : "border-white/5 bg-[#1b1b20] hover:border-white/20 hover:bg-[#222228]"
                                                        }`}
                                                >

                                                    {/* Selection Indicator */}
                                                    {isSelected && (
                                                        <div className="absolute top-2 right-2
                                        h-5 w-5 rounded-full bg-purple-600
                                        flex items-center justify-center">
                                                            <i className="fas fa-check text-white text-[10px]"></i>
                                                        </div>
                                                    )}

                                                    <img
                                                        src={e.gameLogoUrl}
                                                        alt={e.gameName}
                                                        className="w-12 h-12 md:w-14 md:h-14
                                    object-contain transition-transform duration-200
                                    group-hover:scale-105"
                                                    />

                                                    <p className="text-[10px] md:text-xs text-gray-300
                                    text-center leading-tight line-clamp-2">
                                                        {e.gameName}
                                                    </p>

                                                </div>
                                            )
                                        })}

                                    </div>
                                </div>

                                {/* Footer */}
                                <div className="px-5 py-4 md:px-7 border-t border-white/10
                flex items-center justify-between gap-3">

                                    <p className="text-xs text-gray-500">
                                        {selectedGames.length} games selected
                                    </p>

                                    <div className="flex gap-3">
                                        <button
                                            className="px-5 py-2.5 rounded-xl text-sm font-medium
                        text-gray-400 bg-white/5 hover:bg-white/10
                        hover:text-white transition-all"
                                            onClick={() => SetGlChanging(false)}
                                        >
                                            Cancel
                                        </button>

                                        <button
                                            className="px-6 py-2.5 rounded-xl text-sm font-semibold
                        bg-purple-600 hover:bg-purple-500 text-white
                        shadow-lg shadow-purple-900/20 transition-all"
                                            onClick={savingGames}
                                        >
                                            <i className="fas fa-check mr-2"></i>
                                            Save Games
                                        </button>
                                    </div>
                                </div>

                            </div>
                        </div>
                    )}

                </div>
                {/* Gamer Description */}
                <div className="glass-card p-6 mt-6" data-id="r1wzg6ky">
                    <div className="flex">
                        <h2
                            className="text-xl font-bold mb-1 flex items-center"
                            data-id="9tyqwe1v"
                        >
                            <i className="fas fa-user-pen mr-2 gradient-text"></i>
                            Description
                        </h2>
                        <button className='border border-black rounded-2xl bg-green-900 py-1 px-3 text-xs md:text-sm mt-3 ml-6 mb-4 cursor-pointer' onClick={editDesc}>Edit Description</button>
                    </div>
                    <h3 className='text-xs opacity-50 mb-6'>What Makes You A Unique Gamer ?</h3>
                    <div className="text-sm whitespace-pre-line">{description}</div>
                </div>
                {/* DESCRIPTION MODAL */}
                {descChanging && (
                    <div
                        className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-md"
                        onClick={() => SetDescChanging(false)}
                    />
                )}

                {descChanging && (
                    <div className={`fixed inset-0 z-[70] flex items-center justify-center p-4
        transition-all duration-300
        ${descEdit ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}`}>

                        <div
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-2xl rounded-2xl border border-white/10
            bg-[#141417] shadow-2xl shadow-black/50 p-5 md:p-7">

                            {/* Header */}
                            <div className="flex items-center gap-3 mb-6">

                                <div className="h-11 w-11 rounded-xl bg-purple-600/15
                    border border-purple-500/20 flex items-center justify-center">
                                    <i className="fas fa-user-edit text-purple-400 text-lg"></i>
                                </div>

                                <div>
                                    <h2 className="text-lg font-semibold text-white">
                                        Edit Your Description
                                    </h2>
                                    <p className="text-xs text-gray-500 mt-1">
                                        Tell the community what makes you unique.
                                    </p>
                                </div>

                            </div>

                            {/* Text Area */}
                            <div className="mb-5">

                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    About your gaming personality
                                </label>

                                <textarea
                                    type="text"
                                    value={updatedDescription}
                                    placeholder="Tell others about your gaming experience, favourite genres, achievements, playstyle..."
                                    className="w-full h-64 md:h-72 resize-none rounded-xl
                    bg-[#0c0c0f] border border-white/10
                    p-4 text-sm leading-relaxed text-gray-200
                    placeholder:text-gray-600
                    outline-none transition-all duration-200
                    focus:border-purple-500/60 focus:ring-2 focus:ring-purple-500/10"
                                    onChange={(e) => { SetUpdatedDescription(e.target.value) }}
                                />

                            </div>

                            {/* Footer */}
                            <div className="flex items-center justify-end gap-3">

                                <button
                                    className="px-5 py-2.5 rounded-xl text-sm font-medium
                    text-gray-400 bg-white/5 hover:bg-white/10
                    hover:text-white transition-all"
                                    onClick={() => SetDescChanging(false)}
                                >
                                    Cancel
                                </button>

                                <button
                                    className="px-5 py-2.5 rounded-xl text-sm font-semibold
                    bg-purple-600 hover:bg-purple-500 text-white
                    shadow-lg shadow-purple-900/20 transition-all"
                                    onClick={updateDesc}
                                >
                                    <i className="fas fa-save mr-2"></i>
                                    Update Description
                                </button>

                            </div>

                        </div>
                    </div>
                )}


                {/* Gamer Achievements */}
                <div className="glass-card p-6 mt-6" data-id="r1wzg6ky">
                    <div className="flex">
                        <h2
                            className="text-xl font-bold mb-1 flex items-center"
                            data-id="9tyqwe1v"
                        >
                            <i className="fas fa-trophy mr-2 gradient-text"></i>
                            Achievements
                        </h2>
                        <button className='border border-black rounded-2xl bg-green-900 py-1 px-3 text-xs md:text-sm mt-3 ml-2 md:ml-6 mb-4 cursor-pointer' onClick={editAch}>Edit Achievements</button>
                    </div>
                    <h3 className='text-sm opacity-50 mb-6'>What Have You Achieved As A Gamer ?</h3>
                    <div className="text-sm whitespace-pre-line">{achievements}</div>
                </div>
                {/* DESCRIPTION MODAL */}
                {achChanging && (
                    <div
                        className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-md"
                        onClick={() => SetAchChanging(false)}
                    />
                )}

                {achChanging && (
                    <div className={`fixed inset-0 z-[70] flex items-center justify-center p-4
        transition-all duration-300
        ${achEdit ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}`}>

                        <div
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-2xl rounded-2xl border border-white/10
            bg-[#141417] shadow-2xl shadow-black/50 p-5 md:p-7">

                            {/* Header */}
                            <div className="flex items-center gap-3 mb-6">

                                <div className="h-11 w-11 rounded-xl bg-purple-600/15
                    border border-purple-500/20 flex items-center justify-center">
                                    <i className="fas fa-trophy text-purple-400 text-lg"></i>
                                </div>

                                <div>
                                    <h2 className="text-lg font-semibold text-white">
                                        Edit Your Achievements
                                    </h2>
                                    <p className="text-xs text-gray-500 mt-1">
                                        Tell the community what have you achieved .
                                    </p>
                                </div>

                            </div>

                            {/* Text Area */}
                            <div className="mb-5">

                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    About your gaming achievements
                                </label>

                                <textarea
                                    type="text"
                                    value={updatedAchievements}
                                    placeholder="Tell others about your gaming achievements, ranks, competitive leagues ...."
                                    className="w-full h-64 md:h-72 resize-none rounded-xl
                    bg-[#0c0c0f] border border-white/10
                    p-4 text-sm leading-relaxed text-gray-200
                    placeholder:text-gray-600
                    outline-none transition-all duration-200
                    focus:border-purple-500/60 focus:ring-2 focus:ring-purple-500/10"
                                    onChange={(e) => { SetUpdatedAchievements(e.target.value) }}
                                />

                            </div>

                            {/* Footer */}
                            <div className="flex items-center justify-end gap-3">

                                <button
                                    className="px-5 py-2.5 rounded-xl text-sm font-medium
                    text-gray-400 bg-white/5 hover:bg-white/10
                    hover:text-white transition-all"
                                    onClick={() => SetAchChanging(false)}
                                >
                                    Cancel
                                </button>

                                <button
                                    className="px-5 py-2.5 rounded-xl text-sm font-semibold
                    bg-purple-600 hover:bg-purple-500 text-white
                    shadow-lg shadow-purple-900/20 transition-all"
                                    onClick={updateAch}
                                >
                                    <i className="fas fa-save mr-2"></i>
                                    Update Achievements
                                </button>

                            </div>

                        </div>
                    </div>
                )}
            </div>
        </>


    )
}

export default mainProfile
