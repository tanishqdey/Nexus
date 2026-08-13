import { useState, useEffect } from 'react'
import sampleLogo from "../src/assets/Sample_logo.png"
import Sidebar from './sideBar_navigation'

const searchUser = () => {

    const myUsername = localStorage.getItem("username")
    const avatarurl = localStorage.getItem("avatarUrl")
    const myId = localStorage.getItem("userId")
    const token = localStorage.getItem("accessToken")
    const [username, SetUserName] = useState("")
    const [tags, SetTags] = useState("")
    const [glEdit, SetGlEdit] = useState(null)
    const [glChanging, SetGlChanging] = useState(null)
    const [games, SetGames] = useState([])
    const [selectedGames, SetSelectedGames] = useState([])
    const [results, SetResults] = useState([])
    const [results2, SetResults2] = useState([])
    const [searched, SetSearched] = useState(false)


    async function findUser() {

        SetSearched(true)

        const API_URL = import.meta.env.VITE_Backend_Url;

        //console.log("Searching : ",username)

        const res = await fetch(`${API_URL}/api/searchUser/username`, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                searchedUsername: username
            }),
        });
        const data = await res.json()
        //console.log(data)
        SetUserName("")
        SetResults(data.data || [])
        SetResults2([])

    }

    async function GamesList() {
        SetGlChanging(true)
        SetGlEdit(true)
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
    }, [])

    const toggleGames = (gameId) => {
        SetSelectedGames(prev => prev.includes(gameId) ? prev.filter(id => id !== gameId) : [...prev, gameId])
    }

    async function searchGamesAndTags() {

        SetSearched(true)

        //console.log("sending",selectedGames)
        const API_URL = import.meta.env.VITE_Backend_Url;

        const res = await fetch(
            `${API_URL}/api/search/gamesAndTags`,
            {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    searchGames: selectedGames.length > 0 ? selectedGames : [],
                    searchTags: tags ? [tags] : []
                })
            }
        )

        const data = await res.json()
        SetResults2(data.data || [])
        SetResults([])

        SetGlChanging(false)
        SetGlEdit(false)
    }

    // console.log(results2)

    async function selectingGames() {
        SetGlChanging(false)
        SetGlEdit(false)
    }

    return (
        <>


            <meta charSet="UTF-8" data-id="lhr46jqz" />
            <meta
                name="viewport"
                content="width=device-width, initial-scale=1.0"
                data-id="ngm8c57s"
            />
            <title data-id="svqp0cr3">NEXUS | Search User</title>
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
                    avatarUrl={avatarurl}
                    sampleLogo={sampleLogo}
                />
            </div>
            <div className="flex-1 ml-20 md:ml-64 p-6 relative" data-id="98kjscl1">
                <input
                    type="username"
                    id="username"
                    value={username}
                    onChange={(e) => { SetUserName(e.target.value) }}
                    placeholder="Enter Username"
                    className="mt-10 w-[50vw] px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    data-id="pt0rhh32"
                />
                <button
                    id="findUser"
                    className="ml-5 mb-6 w-[10vw] md:w-[5vw] mt-6 bg-purple-600 text-white font-bold text-2xl py-1 md:py-2 md:px-4 rounded-2xl hover:bg-blue-700 transition duration-300 cursor-pointer"
                    data-id="8afeobrw"
                    onClick={findUser}
                ><span className="material-symbols-outlined">
                        person_search
                    </span></button>

                <div className="w-[80vw] h-[1px] bg-gradient-to-r from-transparent via-purple-500 to-transparent"></div>


                <div className="flex gap-3 md:gap-5 mt-10 flex-col md:flex-row">
                    <input
                        type="username"
                        id="username"
                        value={tags}
                        onChange={(e) => { SetTags(e.target.value) }}
                        placeholder="Search Gamer Tag"
                        className="w-[50vw] h-[4vh] md:w-[30vw] md:h-[6vh] px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        data-id="pt0rhh32"
                    />

                    <div className="glass-card py-2 w-[70vw] h-[7vh] md:w-[25vw] md:h-[9vh] items-center" data-id="69j3x0am">
                        <div className='flex'>
                            <div>
                                <h2
                                    className="text-sm md:text-xl font-bold mb-1 flex items-center ml-[2vw]"
                                    data-id="9tyqwe1v"
                                >
                                    Search By Games
                                </h2>
                                <h4 className="text-xs md:text-sm ml-[4vw] text-gray-500">{`${selectedGames.length} games selected`}</h4>
                            </div>
                            <button className='border border-black rounded-2xl bg-green-900 py-1 px-3 text-xs md:text-sm ml-6 mb-4 cursor-pointer mt-2' onClick={GamesList}>Select Games</button>
                        </div>
                    </div>

                    <button
                        id="findUser"
                        className="mb-5 md:mb-12 w-[25vw] md:w-[5vw] bg-orange-800 text-white font-bold text-2xl py-2 px-4 rounded-2xl hover:bg-blue-700 transition duration-300 cursor-pointer ml-[23vw] md:ml-0"
                        data-id="8afeobrw"
                        onClick={searchGamesAndTags}
                    ><span className="material-symbols-outlined">
                            person_search
                        </span></button>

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
                        className={`glass-card fixed left-1/2 top-1/2 ml-[8vw] w-[300px] h-[42vh] md:w-[45vw] md:h-[45vh]
    -translate-x-1/2 -translate-y-1/2 p-6 transition-all duration-300 z-50
    ${glEdit ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}`}
                    >
                        <label className="block text-sm mb-3">Select Games You Played</label>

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

                                        <div key={e.gameId} onClick={() => toggleGames(e.gameId)} className={`flex w-[90px] h-[75px] md:h-[70px] md:w-[80px] flex-col cursor-pointer rounded-xl items-center justify-center transition-all duration-200 ease-in-out border-2
          ${isSelected ? "border-cyan-300 bg-cyan-600 shadow-lg shadow-cyan-500/40 scale-105" : "border-transparent hover:border-gray-500 hover:scale-105"}`}>
                                            <img src={e.gameLogoUrl} alt={e.gameName} className="w-[20vw] h-[13vh] md:h-[8vh] md:w-[10vw] object-contain mb-2 hover:scale-110" />
                                            {/* <p className='text-xs text-gray-200 text-center'>{e.gameName}</p> */}
                                        </div>

                                    )
                                })}
                            </div>
                        </div>

                        <button
                            className="mt-4 px-3 py-1 bg-indigo-900 bg-opacity-30 rounded-full text-sm ml-[12vw] md:ml-[15vw]"
                            onClick={selectingGames}
                        >
                            Select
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

                <div className="w-[80vw] h-[1px] bg-gradient-to-r from-transparent via-purple-500 to-transparent mb-5"></div>


                {results.map(e => (
                    <div key={e._id} className="glass-card px-3 md:p-6 mb-6 relative" data-id="v591g0eh">
                        <div className="pulse-halo" data-id="169swn37" />
                        <div
                            className="flex flex-row items-center"
                            data-id="vwb4k5cm"
                        >
                            <div
                                className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-indigo-700 to-purple-700 flex items-center justify-center mb-4 md:mb-0 md:mr-6"
                                data-id="rnj2motw"
                            >
                                <img src={e.avatar?.url || sampleLogo} alt='profile' className="flex-shrink-0 w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-indigo-700 to-purple-700 flex items-center justify-center md:mb-0 md:mr-6 md:ml-6" />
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
                                        className="gradient-text md:px-8 md:py-2 rounded-full hover:shadow-sm hover:shadow-pink-500/30 transition-all text-xs md:text-sm font-medium cursor-pointer"
                                        data-id="w5vtkmfk"
                                        href={`/userProfile/${e._id}`}
                                    >
                                        See Profile
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                ))}


                {results2.map(e => (
                    <div key={e._id} className="glass-card px-3 py-2 md:p-6 mb-6 relative" data-id="v591g0eh">
                        <div className="pulse-halo" data-id="169swn37" />
                        <div
                            className="flex flex-row items-center"
                            data-id="vwb4k5cm"
                        >
                            <div
                                className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-indigo-700 to-purple-700 flex items-center justify-center mb-4 md:mb-0 md:mr-6"
                                data-id="rnj2motw"
                            >
                                <img src={e.avatarUrl || sampleLogo} alt='profile' className="flex-shrink-0 w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-indigo-700 to-purple-700 flex items-center justify-center md:mb-0 md:mr-6 md:ml-6" />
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
                                        className="gradient-text md:px-8 py-2 rounded-full hover:shadow-sm hover:shadow-pink-500/30 transition-all text-xs md:text-sm font-medium cursor-pointer"
                                        data-id="w5vtkmfk"
                                        href={`/userProfile/${e._id}`}
                                    >
                                        See Profile
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div className="flex mt-2 md:mt-5 gap-3 md:gap-10">
                            <h3 className='text-sm text-gray-500'>{`${e.gameMatches} games matched`}</h3>
                            <h3 className='text-sm text-gray-500'>{`${e.tagMatches} tags matched`}</h3>
                        </div>
                    </div>

                ))}

                {searched && results.length === 0 && results2.length === 0 && (
                    <div className="glass-card p-8 text-center mt-10">
                        <h3 className="text-xl gradient-text mb-2">No Gamers Found</h3>
                        <p className="text-gray-400 text-xs md:text-sm">
                            Try searching with a different username, game, or tag.
                        </p>
                    </div>
                )}



            </div>
        </>
    )
}

export default searchUser
