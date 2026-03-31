import { NavLink } from "react-router-dom";

const Sidebar = ({ myId, myUserName, avatarUrl, sampleLogo }) => {
    return (
        <div className="flex flex-col h-full">

            {/* Logo */}
            <div className="p-4 border-b border-gray-800">
                <h1 className="text-sm md:text-2xl font-bold gradient-text text-center md:text-left">
                    NEXUS
                </h1>
            </div>

            {/* Navigation Items */}
            <nav className="flex-1 p-2 space-y-1 mt-4">

                <NavLink
                    to={`/profile/${myId}`}
                    className={({ isActive }) =>
                        `nav-item flex items-center p-3 rounded-lg transition-all duration-200 ${isActive ? "active" : ""}`
                    }
                >
                    <i className="fas fa-user-circle text-xl md:text-lg w-8 text-center md:mr-3" />
                    <span className="hidden md:block">
                        Profile
                    </span>
                </NavLink>

                <NavLink
                    to={`/friends/${myId}`}
                    className={({ isActive }) =>
                        `nav-item flex items-center p-3 rounded-lg transition-all duration-200 ${isActive ? "active" : ""}`
                    }
                >
                    <i className="fas fa-user-friends text-xl md:text-lg w-8 text-center md:mr-3" />
                    <span className="hidden md:block">
                        Friends
                    </span>
                </NavLink>

                <NavLink
                    to={`/notifications/${myId}`}
                    className={({ isActive }) =>
                        `nav-item flex items-center p-3 rounded-lg transition-all duration-200 ${isActive ? "active" : ""}`
                    }
                >
                    <span className="material-symbols-outlined mr-[16px] ml-[4px]">
                        notifications
                    </span>
                    <span className="hidden md:block">
                        Notifications
                    </span>
                </NavLink>

                <NavLink
                    to={`/chatUI/${myId}`}
                    className={({ isActive }) =>
                        `nav-item flex items-center p-3 rounded-lg transition-all duration-200 ${isActive ? "active" : ""}`
                    }
                >
                    <i className="fas fa-comment-alt text-xl md:text-lg w-8 text-center md:mr-3" />
                    <span className="hidden md:block">
                        Chat
                    </span>
                </NavLink>

                <NavLink
                    to="/searchUser"
                    className={({ isActive }) =>
                        `nav-item flex items-center p-3 rounded-lg transition-all duration-200 ${isActive ? "active" : ""}`
                    }
                >
                    <span className="material-symbols-outlined">
                        person_search
                    </span>
                    <span className="ml-4 hidden md:block">
                        Search People
                    </span>
                </NavLink>

                <NavLink
                    to={`/guildList/${myId}`}
                    className={({ isActive }) =>
                        `nav-item flex items-center p-3 rounded-lg transition-all duration-200 ${isActive ? "active" : ""}`
                    }
                >
                    <span className="material-symbols-outlined">
                        family_group
                    </span>
                    <span className="ml-4 hidden md:block">
                        Guild
                    </span>
                </NavLink>

            </nav>

            {/* User Profile Mini */}
            <div className="p-4 border-t border-gray-800 mt-auto">
                <div className="flex items-center">

                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-700 to-purple-700 flex items-center justify-center">
                        <img
                            src={avatarUrl || sampleLogo}
                            alt="profile"
                            onError={(e) => (e.target.src = sampleLogo)}
                            className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-700 to-purple-700 flex items-center justify-center"
                        />
                    </div>

                    <div className="ml-3 hidden md:block">
                        <p className="font-medium">
                            {myUserName}
                        </p>
                        <p className="text-xs text-gray-400">
                            Premium Member
                        </p>
                    </div>

                </div>
            </div>

        </div>
    );
};

export default Sidebar;