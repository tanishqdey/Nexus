import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import sampleLogo from "./assets/Sample_logo.png"
import guildSampleLogo from "../src/assets/sample_guild_logo.png"
import Sidebar from './sideBar_navigation.jsx'

const guildUi = () => {

    const navigate = useNavigate()

    const myId = localStorage.getItem("userId")
    const token = localStorage.getItem("accessToken")
    const myUserName = localStorage.getItem("username")
    const avatarUrl = localStorage.getItem("avatarUrl")
    const guildId = localStorage.getItem("guildId")
    const [guildName, SetGuildName] = useState("")
    const [file, setFile] = useState(null)
    const [newGuildName, SetNewGuildName] = useState("")
    const [gnChanging, SetGnChanging] = useState(false)
    const [gnEdit, SetGnEdit] = useState(false)
    const [dpChanging, SetDpChanging] = useState(false)
    const [dpEdit, SetDpEdit] = useState(false)
    const [lcChanging, SetLcChanging] = useState(false)
    const [lcEdit, SetLcEdit] = useState(false)
    const [removeId, SetRemoveId] = useState("")
    const [rcChanging, SetRcChanging] = useState(false)
    const [rcEdit, SetRcEdit] = useState(false)
    const [creatorName, SetCreatorName] = useState("")
    const [creatorId, SetCreatorId] = useState("")
    const [members, SetMembers] = useState([])
    const [guildLogo, SetGuildLogo] = useState("")
    const [friends, SetFriends] = useState([])
    const [remainingFriends, SetRemainingFriends] = useState([])
    const [rfChanging, SetRfChanging] = useState(false)
    const [rfEdit, SetRfEdit] = useState(false)
    const [selectedFriends, SetSelectedFriends] = useState([])
    const [adminChanging, SetAdminChanging] = useState(false)
    const [adminEdit, SetAdminEdit] = useState(false)
    const [selectedMembers, SetSelectedMembers] = useState([])
    const [admins, SetAdmins] = useState([])
    const [newAdminOptions, SetNewAdminOptions] = useState([])
    const [selectedAdmins, SetSelectedAdmins] = useState([])


    async function fetchGuild() {
        const API_URL = import.meta.env.VITE_Backend_Url;
        const res = await fetch(`${API_URL}/api/fetchGuild/guildData/${guildId}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
            cache: "no-store"
        })
        const data = await res.json()
        //console.log(data.data)
        SetGuildLogo(data.data.guildLogo.url)
        localStorage.setItem("guildLogo", data.data.guildLogo.url)
        SetGuildName(data.data.guildName)
        localStorage.setItem("guildName", data.data.guildName)
        SetCreatorName(data.data.creator.userName)
        SetCreatorId(data.data.creator._id)
        SetMembers(data.data.members)
        SetAdmins(data.data?.admins || [])
    }

    useEffect(() => {
        fetchGuild()

        async function fetchFriends() {
            const API_URL = import.meta.env.VITE_Backend_Url;
            const res = await fetch(`${API_URL}/api/friendsList/friends/${myId}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                },
                cache: "no-store"
            })
            const data = await res.json()
            //console.log(data.data)
            SetFriends(data.data)
        }
        fetchFriends()
    }, [])

    useEffect(() => {
        if (!friends.length || !members.length) return

        const memberIds = new Set(
            members.map(m => m._id.toString())
        )

        SetRemainingFriends(
            friends.filter(friend =>
                !memberIds.has(friend._id.toString())
            )
        )

    }, [friends, members])

    useEffect(() => {
        if (admins.length === 0 || !members.length) {
            SetNewAdminOptions(members)
        }

        const adminIds = new Set(
            admins.map(a => (a._id || a).toString())
        )

        SetNewAdminOptions(
            members.filter(member =>
                !adminIds.has(member._id.toString())
            )
        )

    }, [admins, members])

    //console.log(newAdminOptions)


    async function leaveConfirmation() {
        SetLcChanging(true)
        SetLcEdit(true)
    }

    async function leaveGuild() {
        const API_URL = import.meta.env.VITE_Backend_Url;
        const res = await fetch(`${API_URL}/api/exit/leaveGuild/${guildId}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({
                guildId: guildId,
                myId: myId
            }),
            cache: "no-store"
        })
        SetLcChanging(false)
        SetLcEdit(false)
        navigate(`/guildList/${myId}`)
    }

    async function changeGn() {
        SetGnChanging(true)
        SetGnEdit(true)
    }

    async function changeGuildName() {
        const API_URL = import.meta.env.VITE_Backend_Url;
        const res = await fetch(`${API_URL}/api/change/guildName/${guildId}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({
                guildId: guildId,
                newGN: newGuildName
            }),
            cache: "no-store"
        })
        SetGnChanging(false)
        SetGnEdit(false)
        await fetchGuild()
    }

    async function editGL() {
        SetDpChanging(true)
        SetDpEdit(true)
    }

    async function changeGuildLogo() {
        const formData = new FormData()

        formData.append("guildId", guildId)
        formData.append("newGuildLogo", file)

        const API_URL = import.meta.env.VITE_Backend_Url;
        const res = await fetch(`${API_URL}/api/change/guildLogo/${guildId}`, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`
            },
            body: formData
        })
        SetDpChanging(false)
        SetDpEdit(false)
        await fetchGuild()
    }

    async function editRemove(id) {
        SetRcChanging(true)
        SetRcEdit(true)
        SetRemoveId(id)
    }

    async function Remove() {
        const API_URL = import.meta.env.VITE_Backend_Url;
        const res = await fetch(`${API_URL}/api/remove/guildMember/${guildId}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({
                guildId: guildId,
                id: removeId
            })
        })
        SetRcChanging(false)
        SetRcEdit(false)
        await fetchGuild()
    }

    async function editAdd() {
        SetRfChanging(true)
        SetRfEdit(true)
    }

    //console.log(remainingFriends)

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

    async function addMembers() {
        const API_URL = import.meta.env.VITE_Backend_Url;
        const res = await fetch(`${API_URL}/api/addMembers/newGuildMembers/${guildId}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({
                newMembers: selectedFriends,
                members: members,
                guildId: guildId
            })
        })
        SetRfChanging(false)
        SetRfEdit(false)
        await fetchGuild()

    }

    async function editAdmins() {
        SetAdminChanging(true)
        SetAdminEdit(true)
    }
    const handleSelect2 = (id) => {
        SetSelectedAdmins((prev) => {
            if (prev.includes(id)) {
                return selectedAdmins.filter(aid => aid !== id)
            }
            else {
                return [...prev, id]
            }
        })
    }

    async function makeAdmins() {
        const API_URL = import.meta.env.VITE_Backend_Url;
        const res = await fetch(`${API_URL}/api/admins/makeAdmins/${guildId}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({
                admins: admins,
                newAdmins: selectedAdmins,
                guildId: guildId
            })
        })
        SetAdminChanging(false)
        SetAdminEdit(false)
        await fetchGuild()

    }

    const isAdmin = admins.some(admin =>
        (admin._id || admin).toString() === myId.toString()
    )

    console.log(admins)


    return (
        <>
            <meta charSet="UTF-8" data-id="lhr46jqz" />
            <meta
                name="viewport"
                content="width=device-width, initial-scale=1.0"
                data-id="ngm8c57s"
            />
            <title data-id="svqp0cr3">NEXUS | Guild</title>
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
                <div className="flex flex-col items-center">
                    <div
                        className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-indigo-700 to-purple-700 flex items-center justify-center mb-4 md:mb-0 md:mr-6"
                        data-id="rnj2motw"
                    >
                        <img src={guildLogo || guildSampleLogo} alt='profile' className='w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-indigo-700 to-purple-700 flex items-center justify-center md:mb-0 md:mr-6 md:ml-6' />
                        {/* <i className="fas fa-user text-4xl" data-id="lcz4klut" /> */}
                    </div>
                    <div className="text-4xl font-bold">{guildName}</div>
                    <div className="text-lg font-bold-lg">
                        <span className='text-green-600 mr-3'>Creator :-</span>
                        <span className='text-yellow-500'>{creatorName}</span>
                    </div>
                    <div className="w-[80vw] h-[1px] bg-gradient-to-r from-transparent via-purple-500 to-transparent mb-3 mt-3"></div>

                    <div className="flex mt-2 gap-7 md:gap-3 mb-[5vh]">
                        <button
                            className={creatorId == myId || isAdmin ? "px-2 md:px-2 py-1 md:py-0 bg-orange-700 bg-opacity-30 rounded-full text-xs md:text-sm cursor-pointer" : "hidden"}
                            onClick={editGL}
                        >
                            Change Guild Logo
                        </button>
                        <button
                            className="px-2 md:px-2 py-1 bg-violet-800 bg-opacity-30 rounded-full text-xs md:text-sm cursor-pointer"
                            onClick={() => navigate(`/guildChat/${guildId}`)}
                        >
                            Guild Chat
                        </button>
                        <button
                            className={creatorId == myId || isAdmin ? "px-2 md:px-2 py-1 bg-orange-700 bg-opacity-30 rounded-full text-xs md:text-sm cursor-pointer" : "hidden"}
                            onClick={changeGn}
                        >
                            Change Guild Name
                        </button>

                    </div>
                    <div className="text-2xl font-bold text-gray-400 mb-7">Guild Members</div>
                    <div className="flex mt-2 gap-7 md:gap-3 mb-[5vh]">
                        <button
                            className={creatorId == myId ? "hidden" : "px-2 md:px-2 py-1 bg-red-700 bg-opacity-30 rounded-full text-xs md:text-sm cursor-pointer"}
                            onClick={leaveConfirmation}
                        >
                            Leave Guild
                        </button>
                        <button
                            className={creatorId == myId || isAdmin ? "px-2 md:px-2 py-1 bg-green-900 bg-opacity-30 rounded-full text-xs md:text-sm cursor-pointer" : "hidden"}
                            onClick={editAdd}
                        >
                            Add Members
                        </button>
                        <button
                            className={creatorId == myId ? "px-2 md:px-2 py-1 bg-green-900 bg-opacity-30 rounded-full text-xs md:text-sm cursor-pointer" : "hidden"}
                            onClick={editAdmins}
                        >
                            Make Admins
                        </button>
                    </div>
                    {members.map((e) => (
                        <div key={e._id} className="glass-card w-full max-w-md p-3 mb-3">
                            <div className="flex items-center justify-between">

                                <div className="flex items-center gap-3">
                                    <img
                                        src={e.avatar?.url || sampleLogo}
                                        className="w-12 h-12 rounded-full"
                                        alt='profile'
                                    />

                                    <div className="flex flex-col">
                                        <p className="text-lg font-bold">{e.userName}</p>
                                        <a
                                            href={`/userProfile/${e._id}`}
                                            className="text-xs text-purple-500"
                                        >
                                            See Profile
                                        </a>
                                        <div className={admins.includes(e._id) ? "text-xs w-fit px-2 border border-black text-white bg-blue-800 rounded-sm font-bold" : "hidden"}>Admin</div>
                                    </div>
                                </div>

                                {/* RIGHT */}
                                <button className={creatorId == myId && myId != e._id ? "text-sm bg-red-800 px-2 py-1 rounded-lg" : "hidden"}
                                    onClick={() => editRemove(e._id)}>
                                    Remove
                                </button>

                            </div>
                        </div>
                    ))}

                    {/* BACKDROP BLUR */}
                    {gnChanging && (
                        <div
                            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
                            onClick={() => SetGnChanging(false)}
                        />
                    )}
                    {gnChanging && (
                        <div
                            className={`glass-card absolute left-1/2 top-1/2 md:top-1/3 w-[300px] h-[180px] md:w-[300px] md:h-[180px]
    -translate-x-1/2 -translate-y-1/2 p-6 transition-all duration-300 z-50
    ${gnEdit ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}`}
                        >
                            <label className="block text-sm mb-3 ml-[9vw] md:ml-[2vw] font-bold">Change New Guild Name</label>

                            <input
                                type="text"
                                value={newGuildName}
                                className="w-full h-10 resize-none overflow-y-auto overflow-x-hidden
  bg-transparent border border-gray-600 rounded-md p-3 text-gray-200
  focus:outline-none focus:ring-2 focus:ring-indigo-600"
                                onChange={(e) => { SetNewGuildName(e.target.value) }}
                            />

                            <button
                                className="mt-6 px-3 py-1 bg-indigo-900 bg-opacity-30 rounded-full text-sm ml-[11vw] md:ml-[3vw] cursor-pointer"
                                onClick={changeGuildName}
                            >
                                Change
                            </button>
                            <button
                                className="px-3 py-1 bg-gray-700 rounded-full text-sm ml-3 cursor-pointer"
                                onClick={() => SetGnChanging(false)}
                            >
                                Cancel
                            </button>
                        </div>
                    )}

                    {lcChanging && (
                        <div
                            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
                            onClick={() => SetLcChanging(false)}
                        />
                    )}
                    {lcChanging && (
                        <div
                            className={`glass-card absolute left-1/2 top-1/2 md:top-1/4 w-[300px] h-[150px] md:w-[400px] md:h-[150px]
    -translate-x-1/2 -translate-y-1/2 p-6 transition-all duration-300 z-50
    ${lcEdit ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}`}
                        >
                            <label className="block text-sm mb-3 ml-3 md:ml-[4vw]">Are You Sure You want to leave ?</label>

                            <button
                                className="mt-6 px-3 py-1 bg-indigo-900 bg-opacity-30 rounded-full text-sm ml-[10vw] md:ml-[5vw] cursor-pointer"
                                onClick={leaveGuild}
                            >
                                Change
                            </button>
                            <button
                                className="px-3 py-1 bg-gray-700 rounded-full text-sm ml-3 cursor-pointer"
                                onClick={() => SetLcChanging(false)}
                            >
                                Cancel
                            </button>
                        </div>
                    )}

                    {dpChanging && (
                        <div
                            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-60"
                            onClick={() => SetDpChanging(false)}
                        />
                    )}

                    {dpChanging && (
                        <div
                            className={`glass-card fixed left-3/5 top-1/2 w-[300px] md:w-[350px] h-[160px]
    -translate-x-1/2 -translate-y-1/2 p-6 transition-all duration-300 z-70
    ${dpEdit ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}`}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <label className="block text-sm md:text-lg mb-3 ml-[14vw] md:ml-[4vw] font-bold">Change Guild Logo</label>

                            <input
                                type="file"
                                onChange={(e) => setFile(e.target.files[0])}
                                className="block ml-[2vw] w-full text-sm text-gray-300
      file:mr-4 file:py-2 file:px-4
      file:rounded-full file:border-0
      file:text-sm file:bg-indigo-900 file:bg-opacity-30
      cursor-pointer"
                            />

                            <div className="flex gap-5 mt-3 ml-[13vw] md:ml-[5vw]">
                                <button
                                    className="px-2 py-1 bg-indigo-600 rounded-xl text-sm cursor-pointer"
                                    onClick={changeGuildLogo}
                                >
                                    Change
                                </button>

                                <button
                                    className="px-2 py-1 bg-gray-600 rounded-xl text-sm cursor-pointer"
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

                    {rcChanging && (
                        <div
                            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
                            onClick={() => SetRcChanging(false)}
                        />
                    )}
                    {rcChanging && (
                        <div
                            className={`glass-card absolute left-1/2 top-1/2 md:top-1/4 w-[300px] h-[150px] md:w-[400px] md:h-[150px]
    -translate-x-1/2 -translate-y-1/2 p-6 transition-all duration-300 z-50
    ${rcEdit ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}`}
                        >
                            <label className="block text-sm mb-3 ml-3 md:ml-[4vw]">Are You Sure You want to remove ?</label>

                            <button
                                className="mt-6 px-3 py-1 bg-indigo-900 bg-opacity-30 rounded-full text-sm ml-[10vw] md:ml-[6vw] cursor-pointer"
                                onClick={Remove}
                            >
                                Remove
                            </button>
                            <button
                                className="px-3 py-1 bg-gray-700 rounded-full text-sm ml-3 cursor-pointer"
                                onClick={() => SetRcChanging(false)}
                            >
                                Cancel
                            </button>
                        </div>
                    )}

                    {rfChanging && (
                        <div
                            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
                            onClick={() => SetRfChanging(false)}
                        />
                    )}

                    {rfChanging && (
                        <div
                            className={`glass-card fixed left-1/2 md:left-3/5 top-1/2 w-[300px] h-fit md:w-[480px] md:h-fit
                        -translate-x-1/2 -translate-y-1/2 p-6 transition-all duration-300 z-50 ml-[9vw] md:ml-0
                        ${rfEdit ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}`}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <label className="block text-lg mb-3 font-bold ml-[11vw] md:ml-[9vw]">Add New Members</label>

                            {remainingFriends.map((e) => (
                                <div key={e._id} className="glass-card px-1 py-1 h-fit md:p-1 mb-3 relative">
                                    <div className="pulse-halo" />

                                    <div className="flex flex-row justify-between p-1 border-t border-gray-800 mt-auto" data-id="6nvqvu9o">
                                        <div className="flex items-center" data-id="6sfs4kmk">
                                            <div
                                                className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-700 to-purple-700 flex items-center justify-center"
                                                data-id="deqha12s"
                                            >
                                                <img src={e.avatar || sampleLogo} alt='profile' onError={(e) => (e.target.src = sampleLogo)} className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-700 to-purple-700 flex items-center justify-center" />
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
                                className="mt-4 px-3 py-1 bg-indigo-900 bg-opacity-30 rounded-full text-sm cursor-pointer ml-[14vw] md:ml-[9vw] cursor-pointer"
                                onClick={addMembers}
                            >
                                Add
                            </button>

                            <button
                                className="px-3 py-1 bg-gray-700 rounded-full text-sm ml-3 cursor-pointer"
                                onClick={() => SetRfChanging(false)}
                            >
                                Cancel
                            </button>
                        </div>
                    )}

                    {adminChanging && (
                        <div
                            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
                            onClick={() => SetAdminChanging(false)}
                        />
                    )}

                    {adminChanging && (
                        <div
                            className={`glass-card fixed left-1/2 md:left-3/5 top-1/2 w-[300px] h-fit md:w-[480px] md:h-fit
                        -translate-x-1/2 -translate-y-1/2 p-6 transition-all duration-300 z-50 ml-[9vw] md:ml-0
                        ${adminEdit ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}`}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <label className="block text-lg mb-3 font-bold ml-[14vw] md:ml-[9vw]">Make Admins</label>

                            {newAdminOptions.map((e) => (
                                <div key={e._id} className="glass-card px-1 py-1 h-fit md:p-1 mb-3 relative">
                                    <div className="pulse-halo" />

                                    <div className="flex flex-row justify-between p-1 border-t border-gray-800 mt-auto" data-id="6nvqvu9o">
                                        <div className="flex items-center" data-id="6sfs4kmk">
                                            <div
                                                className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-700 to-purple-700 flex items-center justify-center"
                                                data-id="deqha12s"
                                            >
                                                <img src={e.avatar?.url || sampleLogo} alt='profile' onError={(e) => (e.target.src = sampleLogo)} className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-700 to-purple-700 flex items-center justify-center" />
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
                                            onChange={() => handleSelect2(e._id)}
                                        />
                                    </div>
                                </div>
                            ))}

                            <button
                                className="mt-4 px-3 py-1 bg-indigo-900 bg-opacity-30 rounded-full text-sm cursor-pointer ml-[14vw] md:ml-[9vw]"
                                onClick={makeAdmins}
                            >
                                Make
                            </button>

                            <button
                                className="px-3 py-1 bg-gray-700 rounded-full text-sm ml-3 cursor-pointer"
                                onClick={() => SetAdminChanging(false)}
                            >
                                Cancel
                            </button>
                        </div>
                    )}


                </div>
            </div >
        </>
    )
}

export default guildUi
