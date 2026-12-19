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
    const [showFilters, setShowFilters] = useState(false);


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
        console.log("UserName search : ")
        console.log(data)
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
            <meta charSet="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <title>NEXUS | Discover Players</title>

            <link
                rel="stylesheet"
                href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
            />

            <style
                dangerouslySetInnerHTML={{
                    __html: `
                    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');

                    body {
                        font-family: 'Inter', sans-serif;
                        background: #09090b;
                        color: #f5f5f5;
                        overflow-x: hidden;
                    }

                    .glass-card {
                        background: rgba(23,23,27,0.85);
                        border: 1px solid rgba(255,255,255,0.08);
                        border-radius: 16px;
                    }

                    .gradient-text {
                        background: linear-gradient(90deg,#a855f7,#d946ef);
                        -webkit-background-clip: text;
                        background-clip: text;
                        color: transparent;
                    }

                    .search-input {
                        background: #111114;
                        border: 1px solid #33333b;
                        transition: all .2s ease;
                    }

                    .search-input:focus {
                        border-color: #9333ea;
                        outline: none;
                        box-shadow: 0 0 0 3px rgba(147,51,234,.12);
                    }

                    .game-option {
                        transition: all .2s ease;
                    }

                    .game-option:hover {
                        transform: translateY(-2px);
                        border-color: rgba(168,85,247,.6);
                        background: rgba(147,51,234,.08);
                    }

                    .game-option.selected {
                        border-color: #9333ea;
                        background: rgba(147,51,234,.15);
                        box-shadow: 0 0 15px rgba(147,51,234,.12);
                    }

                    .primary-btn {
                        background: linear-gradient(135deg,#7e22ce,#9333ea);
                        transition: all .2s ease;
                    }

                    .primary-btn:hover {
                        background: linear-gradient(135deg,#9333ea,#a855f7);
                        transform: translateY(-1px);
                    }

                    .player-card {
                        transition: border-color .2s ease, transform .2s ease;
                    }

                    .player-card:hover {
                        border-color: rgba(168,85,247,.4);
                        transform: translateY(-2px);
                    }

                    .modal-scroll::-webkit-scrollbar {
                        width: 5px;
                    }

                    .modal-scroll::-webkit-scrollbar-thumb {
                        background: #6533a0;
                        border-radius: 10px;
                    }
                    .nav-item.active {
                        background: rgba(127, 0, 255, 0.15);
                        border-left: 3px solid #7F00FF;
                    }

                    .nav-item:hover:not(.active) {
                        background: rgba(255, 255, 255, 0.05);
                    }
                `
                }}
            />

            {/* SIDEBAR */}
            <div className="w-20 md:w-64 h-screen bg-black border-r border-gray-800 fixed z-50">
                <Sidebar
                    myId={myId}
                    myUserName={myUsername}
                    avatarUrl={avatarurl}
                    sampleLogo={sampleLogo}
                />
            </div>

            {/* MAIN CONTENT */}
            <main className="min-h-screen ml-20 md:ml-64 p-4 sm:p-6 lg:p-10">

                <div className="max-w-6xl mx-auto">

                    {/* PAGE HEADER */}
                    <div className="mb-9">

                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-11 h-11 rounded-xl bg-purple-600/15 border border-purple-500/20 flex items-center justify-center">
                                <i className="fas fa-users text-purple-400 text-lg"></i>
                            </div>

                            <div>
                                <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
                                    Discover Players
                                </h1>
                                <p className="text-gray-500 text-xs md:text-sm mt-1">
                                    Find gamers. Build connections. Play together.
                                </p>
                            </div>
                        </div>

                    </div>


                    {/* USERNAME SEARCH */}
                    <section className="glass-card p-5 md:p-6 mb-6">

                        <div className="flex items-center gap-2 mb-4">
                            <i className="fas fa-user text-purple-400"></i>
                            <h2 className="font-semibold text-lg">
                                Search by Username
                            </h2>
                        </div>

                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                if (username.trim()) findUser();
                            }}
                            className="flex flex-col sm:flex-row gap-3"
                        >

                            <div className="relative flex-1">

                                <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>

                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => SetUserName(e.target.value)}
                                    placeholder="Enter a username..."
                                    className="search-input w-full rounded-xl pl-11 pr-4 py-3.5 text-sm text-white placeholder:text-gray-600"
                                />

                            </div>

                            <button
                                type="button"
                                onClick={() => setShowFilters(prev => !prev)}
                                className="px-6 py-3.5 rounded-xl border border-purple-500/30 bg-purple-500/10 text-purple-300 hover:bg-purple-500/20 transition-all flex items-center justify-center gap-2"
                            >
                                <i className="fas fa-sliders"></i>
                                Filters
                                <i className={`fas fa-chevron-down text-xs transition-transform duration-200 ${showFilters ? "rotate-180" : ""
                                    }`}></i>
                            </button>

                            <button
                                type="submit"
                                disabled={!username.trim()}
                                className="primary-btn px-7 py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                                <i className="fas fa-search"></i>
                                Find Player
                            </button>

                        </form>

                        <p className="text-gray-600 text-xs mt-3">
                            Search directly using someone's NEXUS username.
                        </p>

                    </section>


                    {/* ADVANCED FILTERS */}
                    {/* ADVANCED FILTERS */}
                    {showFilters && (
                        <section className="glass-card p-5 md:p-6 mb-8 animate-in fade-in slide-in-from-top-2 duration-300">

                            {/* FILTER HEADER */}
                            <div className="flex items-center justify-between gap-3 mb-6">

                                <div className="flex items-center gap-3">

                                    <div className="w-10 h-10 rounded-xl bg-purple-600/15 flex items-center justify-center">
                                        <i className="fas fa-sliders text-purple-400"></i>
                                    </div>

                                    <div>
                                        <h2 className="text-lg font-semibold">
                                            Advanced Filters
                                        </h2>

                                        <p className="text-gray-500 text-xs mt-1">
                                            Find players based on gaming preferences.
                                        </p>
                                    </div>

                                </div>

                                <button
                                    type="button"
                                    onClick={() => {
                                        SetSelectedGames([]);
                                        SetTags("");
                                        SetResults([]);
                                        SetResults2([]);
                                        SetSearched(false);
                                    }}
                                    className="text-xs text-gray-400 hover:text-purple-400 transition-colors"
                                >
                                    <i className="fas fa-rotate-left mr-1"></i>
                                    Reset
                                </button>

                            </div>


                            {/* GAMES FILTER */}
                            <div className="mb-6">

                                <div className="flex items-center justify-between mb-3">

                                    <div>
                                        <h3 className="font-semibold text-sm">
                                            <i className="fas fa-gamepad text-purple-400 mr-2"></i>
                                            Games
                                        </h3>

                                        <p className="text-gray-500 text-xs mt-1">
                                            Select games you want to find players for.
                                        </p>
                                    </div>

                                    <span className="text-xs text-purple-300 bg-purple-500/10 border border-purple-500/20 px-3 py-1.5 rounded-full">
                                        {selectedGames.length} Selected
                                    </span>

                                </div>


                                {/* SELECTED GAME CHIPS */}
                                {selectedGames.length > 0 && (

                                    <div className="flex flex-wrap gap-2 mb-4">

                                        {selectedGames.map(id => {

                                            const game = games.find(
                                                g => g.gameId === id
                                            );

                                            if (!game) return null;

                                            return (
                                                <button
                                                    key={id}
                                                    type="button"
                                                    onClick={() => toggleGames(id)}
                                                    className="flex items-center gap-2 px-3 py-2 rounded-lg bg-purple-600/15 border border-purple-500/30 text-purple-200 text-xs hover:bg-red-500/10 hover:border-red-500/30 hover:text-red-300 transition-all"
                                                >
                                                    {game.gameName}
                                                    <i className="fas fa-xmark"></i>
                                                </button>
                                            );
                                        })}

                                    </div>
                                )}


                                {/* GAME SELECTOR */}
                                <button
                                    type="button"
                                    onClick={GamesList}
                                    className="w-full border border-dashed border-gray-700 hover:border-purple-500/60 rounded-xl p-4 flex items-center justify-between gap-3 bg-[#111114] hover:bg-purple-500/5 transition-all group"
                                >

                                    <div className="flex items-center gap-3">

                                        <div className="w-10 h-10 rounded-lg bg-purple-600/15 flex items-center justify-center">
                                            <i className="fas fa-plus text-purple-400"></i>
                                        </div>

                                        <div className="text-left">
                                            <p className="text-sm font-medium group-hover:text-purple-300 transition-colors">
                                                Select Games
                                            </p>

                                            <p className="text-xs text-gray-500 mt-1">
                                                {selectedGames.length > 0
                                                    ? `${selectedGames.length} games added to your filters`
                                                    : "Choose one or more games"}
                                            </p>
                                        </div>

                                    </div>

                                    <i className="fas fa-chevron-right text-gray-500"></i>

                                </button>

                            </div>


                            <div className="border-t border-gray-800 my-6"></div>


                            {/* GAMER TAG FILTER */}
                            <div className="mb-6">

                                <h3 className="font-semibold text-sm mb-1">
                                    <i className="fas fa-hashtag text-purple-400 mr-2"></i>
                                    Gamer Tag
                                </h3>

                                <p className="text-gray-500 text-xs mb-3">
                                    Search players using their in-game identity.
                                </p>

                                <div className="relative">

                                    <i className="fas fa-tag absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>

                                    <input
                                        type="text"
                                        value={tags}
                                        onChange={(e) => SetTags(e.target.value)}
                                        placeholder="Enter gamer tag..."
                                        className="search-input w-full rounded-xl pl-11 pr-4 py-3.5 text-sm text-white placeholder:text-gray-600"
                                    />

                                </div>

                            </div>


                            {/* APPLY FILTERS */}
                            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">

                                <p className="text-xs text-gray-500">
                                    <i className="fas fa-info-circle mr-1"></i>
                                    You can combine games and gamer tags.
                                </p>

                                <button
                                    type="button"
                                    onClick={searchGamesAndTags}
                                    disabled={selectedGames.length === 0 && !tags.trim()}
                                    className="primary-btn px-7 py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
                                >
                                    <i className="fas fa-filter"></i>
                                    Apply Filters
                                </button>

                            </div>

                        </section>
                    )}


                    {/* SEARCH RESULTS */}
                    <section>

                        <div className="flex items-center justify-between mb-5">

                            <div>
                                <h2 className="text-xl font-bold">
                                    Search Results
                                </h2>

                                <p className="text-gray-500 text-xs mt-1">
                                    {searched
                                        ? "Players matching your search"
                                        : "Discover gamers across NEXUS"}
                                </p>
                            </div>

                            {searched && (
                                <span className="text-xs px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-gray-400">
                                    {results.length + results2.length} Players
                                </span>
                            )}

                        </div>


                        {/* USERNAME SEARCH RESULTS */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

                            {results.map(e => (

                                <div
                                    key={e._id}
                                    className="glass-card player-card p-5"
                                >

                                    <div className="flex items-center gap-4">

                                        <div className="w-16 h-16 shrink-0 rounded-full overflow-hidden border border-purple-500/40 bg-[#222]">
                                            <img
                                                src={e.avatar?.url || sampleLogo}
                                                alt={e.userName}
                                                onError={(event) => {
                                                    event.currentTarget.onerror = null;
                                                    event.currentTarget.src = sampleLogo;
                                                }}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>

                                        <div className="min-w-0 flex-1">

                                            <h3 className="text-lg font-bold truncate">
                                                {e.userName}
                                            </h3>

                                            <p className="text-sm text-gray-500 truncate mt-1">
                                                {e.fullName || "NEXUS Gamer"}
                                            </p>

                                            <div className="flex gap-2 mt-2">

                                                <span className="text-[10px] px-2 py-1 rounded-full bg-purple-500/15 text-purple-300 border border-purple-500/20">
                                                    Nexian
                                                </span>

                                                <span className="text-[10px] px-2 py-1 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/20">
                                                    Gamer
                                                </span>

                                            </div>

                                        </div>

                                        <a
                                            href={`/userProfile/${e._id}`}
                                            className="shrink-0 w-10 h-10 rounded-xl bg-purple-600/15 border border-purple-500/20 flex items-center justify-center text-purple-300 hover:bg-purple-600 hover:text-white transition-all"
                                            title="View Profile"
                                        >
                                            <i className="fas fa-arrow-up-right-from-square"></i>
                                        </a>

                                    </div>

                                </div>

                            ))}


                            {/* GAME AND TAG SEARCH RESULTS */}
                            {results2.map(e => (

                                <div
                                    key={e._id}
                                    className="glass-card player-card p-5"
                                >

                                    <div className="flex items-center gap-4">

                                        <div className="w-16 h-16 shrink-0 rounded-full overflow-hidden border border-purple-500/40 bg-[#222]">
                                            <img
                                                src={e.avatarUrl || sampleLogo}
                                                alt={e.userName}
                                                onError={(event) => {
                                                    event.currentTarget.onerror = null;
                                                    event.currentTarget.src = sampleLogo;
                                                }}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>

                                        <div className="min-w-0 flex-1">

                                            <h3 className="text-lg font-bold truncate">
                                                {e.userName}
                                            </h3>

                                            <p className="text-sm text-gray-500 truncate mt-1">
                                                {e.fullName || "NEXUS Gamer"}
                                            </p>

                                            <div className="flex gap-2 mt-2">

                                                <span className="text-[10px] px-2 py-1 rounded-full bg-purple-500/15 text-purple-300 border border-purple-500/20">
                                                    Nexian
                                                </span>

                                                <span className="text-[10px] px-2 py-1 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/20">
                                                    Gamer
                                                </span>

                                            </div>

                                        </div>

                                        <a
                                            href={`/userProfile/${e._id}`}
                                            className="shrink-0 w-10 h-10 rounded-xl bg-purple-600/15 border border-purple-500/20 flex items-center justify-center text-purple-300 hover:bg-purple-600 hover:text-white transition-all"
                                            title="View Profile"
                                        >
                                            <i className="fas fa-arrow-up-right-from-square"></i>
                                        </a>

                                    </div>


                                    {/* MATCH INFORMATION */}
                                    <div className="flex flex-wrap gap-3 mt-5 pt-4 border-t border-gray-800">

                                        <div className="flex items-center gap-2 text-xs text-gray-400">
                                            <i className="fas fa-gamepad text-purple-400"></i>
                                            {e.gameMatches} Games Matched
                                        </div>

                                        <div className="flex items-center gap-2 text-xs text-gray-400">
                                            <i className="fas fa-hashtag text-purple-400"></i>
                                            {e.tagMatches} Tags Matched
                                        </div>

                                    </div>

                                </div>

                            ))}

                        </div>


                        {/* EMPTY SEARCH STATE */}
                        {searched && results.length === 0 && results2.length === 0 && (

                            <div className="glass-card p-10 md:p-16 text-center mt-5">

                                <div className="w-16 h-16 rounded-2xl bg-purple-600/10 border border-purple-500/20 flex items-center justify-center mx-auto mb-5">
                                    <i className="fas fa-user-slash text-2xl text-purple-400"></i>
                                </div>

                                <h3 className="text-xl font-bold mb-2">
                                    No Gamers Found
                                </h3>

                                <p className="text-gray-500 text-sm max-w-md mx-auto">
                                    We couldn't find players matching your search.
                                    Try changing your username, selected games or gamer tag.
                                </p>

                                <button
                                    type="button"
                                    onClick={() => {
                                        SetSelectedGames([]);
                                        SetTags("");
                                        SetResults([]);
                                        SetResults2([]);
                                        SetSearched(false);
                                    }}
                                    className="mt-6 text-sm text-purple-400 hover:text-purple-300"
                                >
                                    Clear Search and Try Again
                                </button>

                            </div>

                        )}


                        {/* INITIAL EMPTY STATE */}
                        {!searched && (

                            <div className="glass-card p-10 md:p-14 text-center">

                                <div className="w-16 h-16 rounded-2xl bg-purple-600/10 border border-purple-500/20 flex items-center justify-center mx-auto mb-5">
                                    <i className="fas fa-compass text-2xl text-purple-400"></i>
                                </div>

                                <h3 className="text-lg font-semibold mb-2">
                                    Your next teammate is out there.
                                </h3>

                                <p className="text-gray-500 text-sm max-w-md mx-auto">
                                    Search by username or apply gaming filters
                                    to discover players with similar interests.
                                </p>

                            </div>

                        )}

                    </section>

                </div>


                {/* GAME SELECTION MODAL */}
                {glChanging && (

                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">

                        {/* BACKDROP */}
                        <div
                            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
                            onClick={() => {
                                SetGlChanging(false);
                                SetGlEdit(false);
                            }}
                        />


                        {/* MODAL */}
                        <div
                            className={`glass-card relative w-full max-w-2xl max-h-[85vh] flex flex-col p-5 md:p-7 shadow-2xl shadow-purple-900/20 transition-all duration-300 ${glEdit
                                ? "opacity-100 scale-100"
                                : "opacity-0 scale-95"
                                }`}
                            onClick={(e) => e.stopPropagation()}
                        >

                            {/* MODAL HEADER */}
                            <div className="flex items-start justify-between mb-5">

                                <div>

                                    <div className="flex items-center gap-2">
                                        <i className="fas fa-gamepad text-purple-400 text-lg"></i>

                                        <h2 className="text-xl font-bold">
                                            Select Your Games
                                        </h2>
                                    </div>

                                    <p className="text-xs text-gray-500 mt-2">
                                        Choose all the games you want to use as filters.
                                    </p>

                                </div>

                                <button
                                    type="button"
                                    onClick={() => {
                                        SetGlChanging(false);
                                        SetGlEdit(false);
                                    }}
                                    className="w-9 h-9 rounded-lg bg-white/5 hover:bg-red-500/15 text-gray-400 hover:text-red-400 transition-all"
                                >
                                    <i className="fas fa-xmark"></i>
                                </button>

                            </div>


                            {/* SELECTED COUNT */}
                            <div className="flex items-center justify-between bg-purple-500/10 border border-purple-500/20 rounded-xl px-4 py-3 mb-5">

                                <span className="text-sm text-gray-300">
                                    Selected Games
                                </span>

                                <span className="text-sm font-semibold text-purple-300">
                                    {selectedGames.length} / {games.length}
                                </span>

                            </div>


                            {/* GAMES GRID */}
                            <div className="modal-scroll overflow-y-auto flex-1 min-h-0 pr-2">

                                {games.length > 0 ? (

                                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">

                                        {games.map(e => {

                                            const isSelected = selectedGames.includes(e.gameId);

                                            return (

                                                <button
                                                    key={e.gameId}
                                                    type="button"
                                                    onClick={() => toggleGames(e.gameId)}
                                                    className={`game-option rounded-xl border p-3 flex flex-col items-center justify-center min-h-[125px] ${isSelected
                                                        ? "selected"
                                                        : "border-gray-800 bg-[#111114]"
                                                        }`}
                                                >

                                                    <div className="relative w-16 h-16 mb-3">

                                                        <img
                                                            src={e.gameLogoUrl}
                                                            alt={e.gameName}
                                                            onError={(event) => {
                                                                event.currentTarget.style.opacity = "0.2";
                                                            }}
                                                            className="w-full h-full object-contain"
                                                        />

                                                        {isSelected && (

                                                            <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-purple-600 flex items-center justify-center border-2 border-[#17171b]">
                                                                <i className="fas fa-check text-white text-[10px]"></i>
                                                            </div>

                                                        )}

                                                    </div>

                                                    <p className={`text-xs font-medium text-center ${isSelected
                                                        ? "text-purple-300"
                                                        : "text-gray-300"
                                                        }`}>
                                                        {e.gameName}
                                                    </p>

                                                </button>

                                            );

                                        })}

                                    </div>

                                ) : (

                                    <div className="py-12 text-center">
                                        <i className="fas fa-gamepad text-3xl text-gray-600 mb-3"></i>
                                        <p className="text-sm text-gray-400">
                                            No games available.
                                        </p>
                                    </div>

                                )}

                            </div>


                            {/* MODAL FOOTER */}
                            <div className="flex flex-col-reverse sm:flex-row justify-between items-center gap-3 pt-5 mt-5 border-t border-gray-800">

                                <button
                                    type="button"
                                    onClick={() => SetSelectedGames([])}
                                    className="text-xs text-gray-400 hover:text-red-400 transition-colors"
                                >
                                    Clear Selection
                                </button>

                                <div className="flex gap-3 w-full sm:w-auto">

                                    <button
                                        type="button"
                                        onClick={() => {
                                            SetGlChanging(false);
                                            SetGlEdit(false);
                                        }}
                                        className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-white/5 border border-gray-700 text-gray-300 text-sm hover:bg-white/10 transition-all"
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        type="button"
                                        onClick={selectingGames}
                                        className="primary-btn flex-1 sm:flex-none px-6 py-2.5 rounded-xl text-white text-sm font-semibold"
                                    >
                                        Confirm Selection
                                    </button>

                                </div>

                            </div>

                        </div>

                    </div>

                )}

            </main>
        </>
    )

}

export default searchUser
