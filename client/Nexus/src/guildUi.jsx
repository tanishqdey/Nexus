
import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";

import sampleLogo from "./assets/Sample_logo.png";
import guildSampleLogo from "../src/assets/sample_guild_logo.png";
import Sidebar from "./sideBar_navigation.jsx";

const API_URL = import.meta.env.VITE_Backend_Url;

const guildUi = () => {
    const navigate = useNavigate();

    // ==========================================
    // USER DETAILS
    // ==========================================

    const myId = localStorage.getItem("userId");
    const token = localStorage.getItem("accessToken");
    const myUserName = localStorage.getItem("username");
    const avatarUrl = localStorage.getItem("avatarUrl");
    const guildId = localStorage.getItem("guildId");

    // ==========================================
    // GUILD STATE
    // ==========================================

    const [guildName, setGuildName] = useState("");
    const [guildLogo, setGuildLogo] = useState("");
    const [creatorName, setCreatorName] = useState("");
    const [creatorId, setCreatorId] = useState("");

    const [members, setMembers] = useState([]);
    const [admins, setAdmins] = useState([]);
    const [friends, setFriends] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // ==========================================
    // MODAL STATE
    // ==========================================

    const [activeModal, setActiveModal] = useState(null);

    // Modal values
    const [newGuildName, setNewGuildName] = useState("");
    const [file, setFile] = useState(null);
    const [removeId, setRemoveId] = useState("");

    // Selection states
    const [selectedFriends, setSelectedFriends] = useState([]);
    const [selectedAdmins, setSelectedAdmins] = useState([]);

    // Action loading
    const [actionLoading, setActionLoading] = useState(false);

    // ==========================================
    // PERMISSIONS
    // ==========================================

    const isCreator = creatorId?.toString() === myId?.toString();

    const isAdmin = admins.some(admin =>
        (admin._id || admin).toString() === myId?.toString()
    );

    const canManageGuild = isCreator || isAdmin;

    // ==========================================
    // DERIVED DATA
    // ==========================================

    const remainingFriends = useMemo(() => {
        const memberIds = new Set(
            members.map(member => member._id.toString())
        );

        return friends.filter(friend =>
            !memberIds.has(friend._id.toString())
        );
    }, [friends, members]);

    const newAdminOptions = useMemo(() => {
        const adminIds = new Set(
            admins.map(admin =>
                (admin._id || admin).toString()
            )
        );

        return members.filter(member =>
            !adminIds.has(member._id.toString())
        );
    }, [members, admins]);

    // ==========================================
    // API HELPER
    // ==========================================

    async function apiRequest(endpoint, options = {}) {
        const response = await fetch(`${API_URL}${endpoint}`, {
            ...options,
            headers: {
                ...(options.body instanceof FormData
                    ? {}
                    : { "Content-Type": "application/json" }),
                Authorization: `Bearer ${token}`,
                ...options.headers
            },
            cache: "no-store"
        });

        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
            throw new Error(
                data.message || data.error || "Something went wrong."
            );
        }

        return data;
    }

    // ==========================================
    // FETCH GUILD
    // ==========================================

    async function fetchGuild() {
        const data = await apiRequest(
            `/api/fetchGuild/guildData/${guildId}`
        );

        const guild = data.data;

        setGuildName(guild.guildName || "");
        setGuildLogo(guild.guildLogo?.url || "");
        setCreatorName(guild.creator?.userName || "");
        setCreatorId(guild.creator?._id || "");

        setMembers(guild.members || []);
        setAdmins(guild.admins || []);

        localStorage.setItem("guildName", guild.guildName || "");
        localStorage.setItem("guildLogo", guild.guildLogo?.url || "");
    }

    // ==========================================
    // FETCH FRIENDS
    // ==========================================

    async function fetchFriends() {
        const data = await apiRequest("/api/friendsList/friends");
        setFriends(data.data || []);
    }

    // ==========================================
    // INITIAL DATA FETCH
    // ==========================================

    useEffect(() => {
        let mounted = true;

        async function initializeGuild() {
            try {
                setLoading(true);
                setError("");

                const [guildResponse, friendsResponse] = await Promise.all([
                    apiRequest(`/api/fetchGuild/guildData/${guildId}`),
                    apiRequest("/api/friendsList/friends")
                ]);

                if (!mounted) return;

                const guild = guildResponse.data;

                setGuildName(guild.guildName || "");
                setGuildLogo(guild.guildLogo?.url || "");
                setCreatorName(guild.creator?.userName || "");
                setCreatorId(guild.creator?._id || "");

                setMembers(guild.members || []);
                setAdmins(guild.admins || []);
                setFriends(friendsResponse.data || []);

                localStorage.setItem("guildName", guild.guildName || "");
                localStorage.setItem(
                    "guildLogo",
                    guild.guildLogo?.url || ""
                );

            } catch (err) {
                if (mounted) {
                    setError(err.message);
                }
            } finally {
                if (mounted) setLoading(false);
            }
        }

        if (guildId && token) {
            initializeGuild();
        } else {
            setLoading(false);
            setError("Guild information or authentication is missing.");
        }

        return () => {
            mounted = false;
        };
    }, [guildId, token]);

    // ==========================================
    // MODAL HELPERS
    // ==========================================

    function openModal(type) {
        setActiveModal(type);
    }

    function closeModal() {
        if (actionLoading) return;

        setActiveModal(null);
        setNewGuildName("");
        setFile(null);
        setRemoveId("");
        setSelectedFriends([]);
        setSelectedAdmins([]);
    }

    // ==========================================
    // CHANGE GUILD NAME
    // ==========================================

    async function changeGuildName() {
        if (!newGuildName.trim()) return;

        try {
            setActionLoading(true);

            await apiRequest(`/api/change/guildName/${guildId}`, {
                method: "POST",
                body: JSON.stringify({
                    newGN: newGuildName.trim()
                })
            });

            await fetchGuild();
            closeModal();

        } catch (err) {
            alert(err.message);
        } finally {
            setActionLoading(false);
        }
    }

    // ==========================================
    // CHANGE GUILD LOGO
    // ==========================================

    async function changeGuildLogo() {
        if (!file) return;

        try {
            setActionLoading(true);

            const formData = new FormData();

            formData.append("guildId", guildId);
            formData.append("newGuildLogo", file);

            await apiRequest(`/api/change/guildLogo/${guildId}`, {
                method: "POST",
                body: formData
            });

            await fetchGuild();
            closeModal();

        } catch (err) {
            alert(err.message);
        } finally {
            setActionLoading(false);
        }
    }

    // ==========================================
    // LEAVE GUILD
    // ==========================================

    async function leaveGuild() {
        try {
            setActionLoading(true);

            await apiRequest(`/api/exit/leaveGuild/${guildId}`, {
                method: "POST",
                body: JSON.stringify({
                    guildId
                })
            });

            navigate("/guildList");

        } catch (err) {
            alert(err.message);
        } finally {
            setActionLoading(false);
        }
    }

    // ==========================================
    // REMOVE MEMBER
    // ==========================================

    function editRemove(id) {
        setRemoveId(id);
        openModal("remove");
    }

    async function removeMember() {
        if (!removeId) return;

        try {
            setActionLoading(true);

            await apiRequest(`/api/remove/guildMember/${guildId}`, {
                method: "POST",
                body: JSON.stringify({
                    id: removeId
                })
            });

            await fetchGuild();
            closeModal();

        } catch (err) {
            alert(err.message);
        } finally {
            setActionLoading(false);
        }
    }

    // ==========================================
    // ADD MEMBERS
    // ==========================================

    function handleSelect(id) {
        setSelectedFriends(prev =>
            prev.includes(id)
                ? prev.filter(fid => fid !== id)
                : [...prev, id]
        );
    }

    async function addMembers() {
        if (selectedFriends.length === 0) return;

        try {
            setActionLoading(true);

            await apiRequest(
                `/api/addMembers/newGuildMembers/${guildId}`,
                {
                    method: "POST",
                    body: JSON.stringify({
                        newMembers: selectedFriends,
                        members
                    })
                }
            );

            await fetchGuild();
            closeModal();

        } catch (err) {
            alert(err.message);
        } finally {
            setActionLoading(false);
        }
    }

    // ==========================================
    // MAKE ADMINS
    // ==========================================

    function handleSelectAdmin(id) {
        setSelectedAdmins(prev =>
            prev.includes(id)
                ? prev.filter(aid => aid !== id)
                : [...prev, id]
        );
    }

    async function makeAdmins() {
        if (selectedAdmins.length === 0) return;

        try {
            setActionLoading(true);

            await apiRequest(`/api/admins/makeAdmins/${guildId}`, {
                method: "POST",
                body: JSON.stringify({
                    admins,
                    newAdmins: selectedAdmins
                })
            });

            await fetchGuild();
            closeModal();

        } catch (err) {
            alert(err.message);
        } finally {
            setActionLoading(false);
        }
    }

    // ==========================================
    // REUSABLE AVATAR
    // ==========================================

    function getAvatar(user) {
        if (typeof user?.avatar === "string") {
            return user.avatar;
        }

        return user?.avatar?.url || sampleLogo;
    }

    function handleImageError(e) {
        e.currentTarget.onerror = null;
        e.currentTarget.src = sampleLogo;
    }

    // ==========================================
    // LOADING SCREEN
    // ==========================================

    if (loading) {
        return (
            <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-white">
                <div className="text-center">
                    <i className="fas fa-circle-notch fa-spin text-3xl text-violet-500 mb-4"></i>
                    <p className="text-gray-400">Loading guild...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-5">
                <div className="glass-card p-8 text-center max-w-md">
                    <i className="fas fa-triangle-exclamation text-red-400 text-3xl mb-4"></i>
                    <h2 className="text-xl font-bold text-white">
                        Unable to load guild
                    </h2>
                    <p className="text-gray-400 mt-2">{error}</p>
                    <button
                        onClick={() => window.location.reload()}
                        className="mt-5 px-5 py-2 bg-violet-700 rounded-lg text-white"
                    >
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    // ==========================================
    // MAIN UI
    // ==========================================

    return (
        <>
            <title>NEXUS | Guild</title>

            <link
                rel="stylesheet"
                href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
            />

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

                body {
                    background: #0a0a0a;
                    color: #f5f5f5;
                    font-family: 'Inter', sans-serif;
                    overflow-x: hidden;
                }

                .glass-card {
                    background: rgba(26, 26, 26, 0.78);
                    border: 1px solid rgba(255,255,255,0.08);
                    border-radius: 16px;
                    backdrop-filter: blur(16px);
                    -webkit-backdrop-filter: blur(16px);
                }

                .guild-modal-input {
                    width: 100%;
                    background: rgba(0,0,0,0.3);
                    border: 1px solid rgba(255,255,255,0.1);
                    border-radius: 10px;
                    padding: 12px 14px;
                    color: white;
                    outline: none;
                }

                .guild-modal-input:focus {
                    border-color: #7c3aed;
                }

                .guild-scrollbar::-webkit-scrollbar {
                    width: 5px;
                }

                .guild-scrollbar::-webkit-scrollbar-thumb {
                    background: #444;
                    border-radius: 10px;
                }

                .gradient-text {
                    background: linear-gradient(90deg, #7F00FF 0%, #E100FF 100%);
                    -webkit-background-clip: text;
                    background-clip: text;
                    color: transparent;
                }

                .nav-item.active {
                    background: rgba(127, 0, 255, 0.15);
                    border-left: 3px solid #7F00FF;
                }

                /* Navigation Hover */
                .nav-item:hover:not(.active) {
                    background: rgba(255, 255, 255, 0.05);
                }
            `}</style>

            {/* ==================================
                SIDEBAR
            ================================== */}

            <div className="fixed left-0 top-0 w-20 md:w-64 h-screen bg-black border-r border-gray-800 z-50">
                <Sidebar
                    myId={myId}
                    myUserName={myUserName}
                    avatarUrl={avatarUrl}
                    sampleLogo={sampleLogo}
                />
            </div>

            {/* ==================================
                MAIN CONTENT
            ================================== */}

            <main className="ml-20 md:ml-64 min-h-screen p-4 md:p-8">

                <div className="max-w-6xl mx-auto space-y-8">

                    {/* ==================================
                        GUILD HERO
                    ================================== */}

                    <section className="glass-card overflow-hidden">

                        <div className="h-1 bg-gradient-to-r from-violet-900 via-purple-500 to-indigo-900"></div>

                        <div className="p-5 md:p-8">

                            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">

                                <div className="w-28 h-28 md:w-36 md:h-36 shrink-0 rounded-2xl overflow-hidden border border-violet-500/30 shadow-xl shadow-violet-900/20">
                                    <img
                                        src={guildLogo || guildSampleLogo}
                                        alt="Guild Logo"
                                        onError={(e) => {
                                            e.currentTarget.onerror = null;
                                            e.currentTarget.src = guildSampleLogo;
                                        }}
                                        className="w-full h-full object-contain"
                                    />
                                </div>

                                <div className="flex-1 min-w-0 text-center sm:text-left">

                                    <div className="flex flex-wrap justify-center sm:justify-start items-center gap-2 mb-3">

                                        <span className="text-xs uppercase tracking-widest text-violet-400 font-semibold">
                                            Gaming Community
                                        </span>

                                        {isCreator && (
                                            <span className="px-2 py-1 text-xs rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-400">
                                                <i className="fas fa-crown mr-1"></i>
                                                Owner
                                            </span>
                                        )}

                                        {isAdmin && !isCreator && (
                                            <span className="px-2 py-1 text-xs rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400">
                                                Administrator
                                            </span>
                                        )}

                                    </div>

                                    <h1 className="text-3xl md:text-4xl font-bold break-words">
                                        {guildName}
                                    </h1>

                                    <p className="text-gray-400 mt-2 text-sm">
                                        Created by
                                        <span className="text-violet-400 font-semibold ml-2">
                                            {creatorName}
                                        </span>
                                    </p>

                                    <div className="flex flex-wrap justify-center sm:justify-start gap-3 mt-5">

                                        <div className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 flex items-center gap-2">
                                            <i className="fas fa-users text-violet-400"></i>
                                            <span className="text-sm text-gray-300">
                                                {members.length} Members
                                            </span>
                                        </div>

                                        <div className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 flex items-center gap-2">
                                            <i className="fas fa-shield-halved text-blue-400"></i>
                                            <span className="text-sm text-gray-300">
                                                {admins.length} Admins
                                            </span>
                                        </div>

                                    </div>

                                </div>

                            </div>

                            {/* GUILD ACTIONS */}

                            <div className="flex flex-wrap justify-center sm:justify-start gap-3 mt-7 pt-5 border-t border-white/10">

                                <button
                                    onClick={() => navigate(`/guildChat/${guildId}`)}
                                    className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-violet-700 hover:bg-violet-600 text-white text-sm font-medium transition-all"
                                >
                                    <i className="fas fa-comments"></i>
                                    Guild Chat
                                </button>

                                {canManageGuild && (
                                    <>
                                        <button
                                            onClick={() => openModal("logo")}
                                            className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 text-sm transition-all"
                                        >
                                            <i className="fas fa-image"></i>
                                            Change Logo
                                        </button>

                                        <button
                                            onClick={() => openModal("name")}
                                            className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 text-sm transition-all"
                                        >
                                            <i className="fas fa-pen"></i>
                                            Edit Name
                                        </button>
                                    </>
                                )}

                            </div>

                        </div>
                    </section>

                    {/* ==================================
                        MEMBERS SECTION
                    ================================== */}

                    <section className="space-y-5">

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

                            <div>
                                <h2 className="text-2xl font-bold flex items-center gap-3">
                                    <i className="fas fa-users text-violet-500"></i>
                                    Guild Members
                                </h2>

                                <p className="text-sm text-gray-500 mt-1">
                                    Meet the players in your community.
                                </p>
                            </div>

                            <span className="text-sm text-gray-400 px-3 py-2 rounded-lg bg-white/5 border border-white/10 w-fit">
                                {members.length} Total Members
                            </span>

                        </div>

                        {/* MEMBER MANAGEMENT ACTIONS */}

                        <div className="flex flex-wrap gap-3">

                            {!isCreator && (
                                <button
                                    onClick={() => openModal("leave")}
                                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 text-sm transition-all"
                                >
                                    <i className="fas fa-right-from-bracket"></i>
                                    Leave Guild
                                </button>
                            )}

                            {canManageGuild && (
                                <button
                                    onClick={() => openModal("add")}
                                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-violet-600/10 hover:bg-violet-600/20 border border-violet-500/20 text-violet-400 text-sm transition-all"
                                >
                                    <i className="fas fa-user-plus"></i>
                                    Add Members
                                </button>
                            )}

                            {isCreator && (
                                <button
                                    onClick={() => openModal("admins")}
                                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 text-blue-400 text-sm transition-all"
                                >
                                    <i className="fas fa-shield-halved"></i>
                                    Manage Admins
                                </button>
                            )}

                        </div>

                        {/* MEMBER CARDS */}

                        {members.length > 0 ? (

                            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">

                                {members.map(member => {

                                    const memberIsCreator =
                                        creatorId.toString() === member._id.toString();

                                    const memberIsAdmin = admins.some(
                                        admin =>
                                            (admin._id || admin).toString() ===
                                            member._id.toString()
                                    );

                                    return (
                                        <div
                                            key={member._id}
                                            className="glass-card p-4 hover:border-violet-500/40 transition-all duration-300"
                                        >

                                            <div className="flex items-center gap-3">

                                                <div className="w-16 h-16 shrink-0 rounded-full overflow-hidden border border-violet-500/40 shadow-md bg-[#1a1a1a]">
                                                    <img
                                                        src={getAvatar(member) || sampleLogo}
                                                        alt={member.userName}
                                                        onError={(event) => {
                                                            event.currentTarget.onerror = null;
                                                            event.currentTarget.src = sampleLogo;
                                                        }}
                                                        className="w-full h-full object-cover object-center"
                                                        loading="lazy"
                                                    />
                                                </div>

                                                <div className="flex-1 min-w-0">

                                                    <p className="font-semibold text-white truncate">
                                                        {member.userName}
                                                    </p>

                                                    <div className="flex flex-wrap gap-1.5 mt-1">

                                                        {memberIsCreator && (
                                                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-yellow-500/10 text-yellow-400 border border-yellow-500/20">
                                                                Creator
                                                            </span>
                                                        )}

                                                        {!memberIsCreator && memberIsAdmin && (
                                                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                                                                Admin
                                                            </span>
                                                        )}

                                                        {!memberIsCreator && !memberIsAdmin && (
                                                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-gray-400 border border-white/10">
                                                                Member
                                                            </span>
                                                        )}

                                                    </div>

                                                    <button
                                                        onClick={() => navigate(`/userProfile/${member._id}`)}
                                                        className="text-xs text-violet-400 hover:text-violet-300 mt-2"
                                                    >
                                                        View Profile
                                                        <i className="fas fa-arrow-up-right-from-square ml-1 text-[9px]"></i>
                                                    </button>

                                                </div>

                                            </div>

                                            {/* REMOVE MEMBER */}

                                            {isCreator && !memberIsCreator && (
                                                <div className="mt-4 pt-3 border-t border-white/10 flex justify-end">

                                                    <button
                                                        onClick={() => editRemove(member._id)}
                                                        className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs text-red-400 hover:bg-red-500/10 transition-all"
                                                    >
                                                        <i className="fas fa-user-minus"></i>
                                                        Remove Member
                                                    </button>

                                                </div>
                                            )}

                                        </div>
                                    );
                                })}

                            </div>

                        ) : (

                            <div className="glass-card p-10 text-center">
                                <i className="fas fa-users text-4xl text-gray-600 mb-4"></i>
                                <h3 className="text-lg font-semibold text-gray-300">
                                    No members found
                                </h3>
                            </div>

                        )}

                    </section>

                </div>
            </main>

            {/* ==================================
                MANAGEMENT MODALS
            ================================== */}

            {activeModal && (

                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
                    onClick={closeModal}
                >

                    <div
                        className="glass-card w-full max-w-lg p-5 md:p-6 max-h-[85vh] flex flex-col"
                        onClick={e => e.stopPropagation()}
                    >

                        {/* MODAL HEADER */}

                        <div className="flex items-center justify-between mb-5">

                            <div>
                                <h3 className="text-xl font-bold text-white">

                                    {activeModal === "name" && "Change Guild Name"}
                                    {activeModal === "logo" && "Update Guild Logo"}
                                    {activeModal === "leave" && "Leave Guild"}
                                    {activeModal === "remove" && "Remove Member"}
                                    {activeModal === "add" && "Add Members"}
                                    {activeModal === "admins" && "Manage Administrators"}

                                </h3>

                                <p className="text-xs text-gray-500 mt-1">

                                    {activeModal === "name" && "Choose a new identity for your guild."}
                                    {activeModal === "logo" && "Upload a new guild profile image."}
                                    {activeModal === "leave" && "Confirm your decision."}
                                    {activeModal === "remove" && "Remove this player from your guild."}
                                    {activeModal === "add" && "Invite friends to your community."}
                                    {activeModal === "admins" && "Promote members to administrators."}

                                </p>
                            </div>

                            <button
                                onClick={closeModal}
                                disabled={actionLoading}
                                className="text-gray-500 hover:text-white text-xl"
                            >
                                <i className="fas fa-times"></i>
                            </button>

                        </div>

                        {/* CHANGE NAME */}

                        {activeModal === "name" && (
                            <div className="space-y-4">

                                <label className="text-sm text-gray-400">
                                    New Guild Name
                                </label>

                                <input
                                    type="text"
                                    value={newGuildName}
                                    onChange={e => setNewGuildName(e.target.value)}
                                    placeholder="Enter guild name..."
                                    className="guild-modal-input"
                                    maxLength={50}
                                />

                                <div className="flex justify-end gap-3 pt-3">

                                    <button
                                        onClick={closeModal}
                                        disabled={actionLoading}
                                        className="px-4 py-2 rounded-lg bg-white/5 text-gray-300 text-sm"
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        onClick={changeGuildName}
                                        disabled={!newGuildName.trim() || actionLoading}
                                        className="px-5 py-2 rounded-lg bg-violet-700 hover:bg-violet-600 disabled:opacity-40 text-white text-sm"
                                    >
                                        {actionLoading ? "Saving..." : "Save Changes"}
                                    </button>

                                </div>
                            </div>
                        )}

                        {/* CHANGE LOGO */}

                        {activeModal === "logo" && (
                            <div className="space-y-5">

                                <div className="flex flex-col items-center gap-4 p-5 border border-dashed border-white/20 rounded-xl bg-black/20">

                                    <img
                                        src={
                                            file
                                                ? URL.createObjectURL(file)
                                                : guildLogo || guildSampleLogo
                                        }
                                        alt="Guild preview"
                                        className="w-28 h-28 rounded-2xl object-cover border border-violet-500/30"
                                    />

                                    <label className="cursor-pointer px-4 py-2 rounded-lg bg-violet-700/20 border border-violet-500/30 text-violet-300 text-sm">
                                        <i className="fas fa-upload mr-2"></i>
                                        Choose Image

                                        <input
                                            type="file"
                                            accept="image/*"
                                            className="hidden"
                                            onChange={e => setFile(e.target.files?.[0] || null)}
                                        />
                                    </label>

                                    <p className="text-xs text-gray-500 break-all text-center">
                                        {file?.name || "No image selected"}
                                    </p>

                                </div>

                                <div className="flex justify-end gap-3">

                                    <button
                                        onClick={closeModal}
                                        disabled={actionLoading}
                                        className="px-4 py-2 rounded-lg bg-white/5 text-gray-300 text-sm"
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        onClick={changeGuildLogo}
                                        disabled={!file || actionLoading}
                                        className="px-5 py-2 rounded-lg bg-violet-700 hover:bg-violet-600 disabled:opacity-40 text-white text-sm"
                                    >
                                        {actionLoading ? "Uploading..." : "Update Logo"}
                                    </button>

                                </div>

                            </div>
                        )}

                        {/* LEAVE GUILD */}

                        {activeModal === "leave" && (
                            <div className="text-center py-3">

                                <div className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-4">
                                    <i className="fas fa-right-from-bracket text-red-400 text-2xl"></i>
                                </div>

                                <p className="text-gray-300">
                                    Are you sure you want to leave
                                    <span className="text-white font-semibold">
                                        {" "}{guildName}
                                    </span>?
                                </p>

                                <p className="text-sm text-gray-500 mt-2">
                                    You will lose access to this guild and its chat.
                                </p>

                                <div className="flex justify-center gap-3 mt-7">

                                    <button
                                        onClick={closeModal}
                                        disabled={actionLoading}
                                        className="px-5 py-2 rounded-lg bg-white/5 text-gray-300 text-sm"
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        onClick={leaveGuild}
                                        disabled={actionLoading}
                                        className="px-5 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-white text-sm"
                                    >
                                        {actionLoading ? "Leaving..." : "Leave Guild"}
                                    </button>

                                </div>

                            </div>
                        )}

                        {/* REMOVE MEMBER */}

                        {activeModal === "remove" && (
                            <div className="text-center py-3">

                                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <img
                                        src={members.find(m => m._id === removeId)?.avatar || sampleLogo}
                                        alt="profile"
                                        onError={(e) => {
                                            e.currentTarget.onerror = null;
                                            e.currentTarget.src = sampleLogo;
                                        }}
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                <p className="text-gray-300">
                                    Remove
                                    <span className="text-white font-semibold">
                                        {" "}
                                        {members.find(m => m._id === removeId)?.userName}
                                    </span>
                                    {" "}from this guild?
                                </p>

                                <div className="flex justify-center gap-3 mt-7">

                                    <button
                                        onClick={closeModal}
                                        disabled={actionLoading}
                                        className="px-5 py-2 rounded-lg bg-white/5 text-gray-300 text-sm"
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        onClick={removeMember}
                                        disabled={actionLoading}
                                        className="px-5 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-white text-sm"
                                    >
                                        {actionLoading ? "Removing..." : "Remove Member"}
                                    </button>

                                </div>

                            </div>
                        )}

                        {/* ADD MEMBERS */}

                        {activeModal === "add" && (
                            <>

                                <div className="flex items-center justify-between mb-3">

                                    <span className="text-sm text-gray-400">
                                        Available Friends
                                    </span>

                                    <span className="text-xs text-violet-300 bg-violet-500/10 px-3 py-1 rounded-full">
                                        {selectedFriends.length} Selected
                                    </span>

                                </div>

                                <div className="flex-1 min-h-0 overflow-y-auto guild-scrollbar space-y-2">

                                    {remainingFriends.length > 0 ? (

                                        remainingFriends.map(friend => (

                                            <label
                                                key={friend._id}
                                                className={`flex items-center justify-between gap-3 p-3 rounded-xl border cursor-pointer transition-all ${selectedFriends.includes(friend._id)
                                                    ? "bg-violet-500/10 border-violet-500/50"
                                                    : "bg-white/[0.02] border-white/10 hover:bg-white/5"
                                                    }`}
                                            >

                                                <div className="flex items-center gap-3 min-w-0">

                                                    <img
                                                        src={getAvatar(friend)}
                                                        alt={friend.userName}
                                                        onError={handleImageError}
                                                        className="w-11 h-11 rounded-full object-cover shrink-0"
                                                    />

                                                    <span className="text-sm font-medium truncate">
                                                        {friend.userName}
                                                    </span>

                                                </div>

                                                <input
                                                    type="checkbox"
                                                    checked={selectedFriends.includes(friend._id)}
                                                    onChange={() => handleSelect(friend._id)}
                                                    className="w-4 h-4 accent-violet-600 shrink-0"
                                                />

                                            </label>

                                        ))

                                    ) : (

                                        <div className="py-12 text-center">
                                            <i className="fas fa-user-group text-3xl text-gray-600 mb-3"></i>
                                            <p className="text-gray-300 font-medium">
                                                No friends available
                                            </p>
                                            <p className="text-sm text-gray-500 mt-1">
                                                All your friends are already in this guild.
                                            </p>
                                        </div>

                                    )}

                                </div>

                                <div className="flex justify-end gap-3 pt-4 mt-4 border-t border-white/10">

                                    <button
                                        onClick={closeModal}
                                        disabled={actionLoading}
                                        className="px-4 py-2 rounded-lg bg-white/5 text-gray-300 text-sm"
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        onClick={addMembers}
                                        disabled={selectedFriends.length === 0 || actionLoading}
                                        className="px-5 py-2 rounded-lg bg-violet-700 hover:bg-violet-600 disabled:opacity-40 text-white text-sm"
                                    >
                                        {actionLoading ? "Adding..." : `Add Selected (${selectedFriends.length})`}
                                    </button>

                                </div>

                            </>
                        )}

                        {/* MANAGE ADMINS */}

                        {activeModal === "admins" && (
                            <>

                                <div className="flex items-center justify-between mb-3">

                                    <span className="text-sm text-gray-400">
                                        Eligible Members
                                    </span>

                                    <span className="text-xs text-blue-300 bg-blue-500/10 px-3 py-1 rounded-full">
                                        {selectedAdmins.length} Selected
                                    </span>

                                </div>

                                <div className="flex-1 min-h-0 overflow-y-auto guild-scrollbar space-y-2">

                                    {newAdminOptions.length > 0 ? (

                                        newAdminOptions.map(member => (

                                            <label
                                                key={member._id}
                                                className={`flex items-center justify-between gap-3 p-3 rounded-xl border cursor-pointer transition-all ${selectedAdmins.includes(member._id)
                                                    ? "bg-blue-500/10 border-blue-500/50"
                                                    : "bg-white/[0.02] border-white/10 hover:bg-white/5"
                                                    }`}
                                            >

                                                <div className="flex items-center gap-3 min-w-0">

                                                    <img
                                                        src={getAvatar(member)}
                                                        alt={member.userName}
                                                        onError={handleImageError}
                                                        className="w-11 h-11 rounded-full object-cover shrink-0"
                                                    />

                                                    <div className="min-w-0">
                                                        <p className="text-sm font-medium truncate">
                                                            {member.userName}
                                                        </p>
                                                        <p className="text-xs text-gray-500">
                                                            Guild Member
                                                        </p>
                                                    </div>

                                                </div>

                                                <input
                                                    type="checkbox"
                                                    checked={selectedAdmins.includes(member._id)}
                                                    onChange={() => handleSelectAdmin(member._id)}
                                                    className="w-4 h-4 accent-blue-500 shrink-0"
                                                />

                                            </label>

                                        ))

                                    ) : (

                                        <div className="py-12 text-center">
                                            <i className="fas fa-shield-halved text-3xl text-gray-600 mb-3"></i>
                                            <p className="text-gray-300 font-medium">
                                                No eligible members
                                            </p>
                                            <p className="text-sm text-gray-500 mt-1">
                                                All members are already administrators.
                                            </p>
                                        </div>

                                    )}

                                </div>

                                <div className="flex justify-end gap-3 pt-4 mt-4 border-t border-white/10">

                                    <button
                                        onClick={closeModal}
                                        disabled={actionLoading}
                                        className="px-4 py-2 rounded-lg bg-white/5 text-gray-300 text-sm"
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        onClick={makeAdmins}
                                        disabled={selectedAdmins.length === 0 || actionLoading}
                                        className="px-5 py-2 rounded-lg bg-blue-700 hover:bg-blue-600 disabled:opacity-40 text-white text-sm"
                                    >
                                        {actionLoading ? "Updating..." : `Promote Selected (${selectedAdmins.length})`}
                                    </button>

                                </div>

                            </>
                        )}

                    </div>
                </div>
            )}

        </>
    );
};

export default guildUi;
