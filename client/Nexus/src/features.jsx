import React from "react";
import { Link } from "react-router-dom";

const LearnMore = () => {
    return (
        <>
            <meta charSet="UTF-8" data-id="pea24qvx" />
            <meta
                name="viewport"
                content="width=device-width, initial-scale=1.0"
                data-id="og2adjw1"
            />
            <title data-id="k7d9xls1">NEXUS | Premium Social Community</title>
            <link
                rel="stylesheet"
                href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
                data-id="id8rot0x"
            />
            <style
                data-id="rftdpb2p"
                dangerouslySetInnerHTML={{
                    __html:
                        "\n    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');\n    \n    body {\n      font-family: 'Inter', sans-serif;\n      background-color: #0a0a0a;\n      color: #f5f5f5;\n      overflow-x: hidden;\n    }\n    \n    .glass-card {\n      backdrop-filter: blur(16px) saturate(180%);\n      -webkit-backdrop-filter: blur(16px) saturate(180%);\n      background-color: rgba(26, 26, 26, 0.65);\n      border-radius: 12px;\n      border: 1px solid rgba(255, 255, 255, 0.08);\n    }\n    \n    .gradient-text {\n      background: linear-gradient(90deg, #7F00FF 0%, #E100FF 100%);\n      -webkit-background-clip: text;\n      background-clip: text;\n      color: transparent;\n    }\n    \n    .metallic-button {\n      background: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%);\n      border: 1px solid rgba(255,255,255,0.1);\n      box-shadow: 0 8px 32px rgba(127, 0, 255, 0.25);\n      position: relative;\n      overflow: hidden;\n    }\n    \n    .metallic-button::before {\n      content: '';\n      position: absolute;\n      top: -50%;\n      left: -50%;\n      width: 200%;\n      height: 200%;\n      background: linear-gradient(\n        to bottom right,\n        rgba(255,255,255,0) 0%,\n        rgba(255,255,255,0.1) 50%,\n        rgba(255,255,255,0) 100%\n      );\n      transform: rotate(30deg);\n      transition: all 0.3s ease;\n    }\n    \n    .metallic-button:hover::before {\n      left: 100%;\n    }\n    \n    .feature-card:hover {\n      box-shadow: 0 0 40px rgba(127, 0, 255, 0.3);\n      transform: translateY(-5px);\n    }\n    \n    .pulse-halo {\n      position: absolute;\n      width: 100%;\n      height: 100%;\n      border-radius: 12px;\n      background: radial-gradient(circle, rgba(127, 0, 255, 0.2) 0%, rgba(127, 0, 255, 0) 70%);\n      animation: pulse 4s infinite ease-in-out;\n      z-index: -1;\n    }\n    \n    @keyframes pulse {\n      0% { opacity: 0.5; transform: scale(0.95); }\n      50% { opacity: 1; transform: scale(1.05); }\n      100% { opacity: 0.5; transform: scale(0.95); }\n    }\n    \n    .swiper-button-next::after, .swiper-button-prev::after { content: \"\" !important; }\n    .ac-header{margin:0;padding:0}.ac-trigger{width:100%;cursor:pointer;background-color:transparent;transition:color .25s ease;position:relative;text-decoration:none;margin:0;border:0;outline:none}.ac-panel{overflow:hidden;transition-property:height,visibility;transition-timing-function:ease}.ac.js-enabled .ac-panel{visibility:hidden}.ac.is-active .ac-panel{visibility:visible}.ac.is-active .fa-chevron-down{transform:rotate(180deg)}\n  "
                }}
            />
            <div className="bg-black text-gray-200">

                {/* HERO */}
                <section className="py-28 px-6 bg-gradient-to-b from-black to-gray-900 text-center">
                    <h1 className="text-5xl md:text-7xl font-bold mb-6">
                        Discover <span className="gradient-text">NEXUS</span>
                    </h1>

                    <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                        Nexus is a dedicated social platform built exclusively for gamers.
                        Find teammates, showcase your gaming journey, and connect with
                        players and esports teams around the world.
                    </p>
                </section>

                {/* ABOUT */}
                <section className="py-24 px-6 bg-gradient-to-b from-gray-900 to-black">
                    <div className="max-w-6xl mx-auto text-center">

                        <h2 className="text-4xl font-bold mb-6">
                            What is <span className="gradient-text">Nexus</span> ?
                        </h2>

                        <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
                            Nexus is a gamer-focused networking platform similar to LinkedIn,
                            but designed specifically for the gaming and esports ecosystem.
                            Gamers can create detailed profiles, highlight their skills and
                            achievements, and connect with players who share similar interests
                            and competitive goals.
                        </p>

                    </div>
                </section>

                {/* FEATURES */}
                <section className="py-24 px-6 bg-black">
                    <div className="max-w-7xl mx-auto">

                        <div className="text-center mb-16">
                            <h2 className="text-4xl font-bold">
                                Core <span className="gradient-text">Features</span>
                            </h2>

                            <p className="text-gray-400 mt-4">
                                Everything you need to build your identity as a gamer
                            </p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">

                            {/* Profile */}
                            <div className="glass-card p-8 feature-card transition-all duration-300">
                                <i className="fas fa-user text-3xl mb-5 text-purple-400"></i>

                                <h3 className="text-2xl font-semibold mb-4">
                                    Gamer Profiles
                                </h3>

                                <p className="text-gray-400">
                                    Create a personalized gamer profile with an about section,
                                    gaming journey, playstyle, and identity in the gaming world.
                                </p>
                            </div>

                            {/* Games */}
                            <div className="glass-card p-8 feature-card transition-all duration-300">
                                <i className="fas fa-gamepad text-3xl mb-5 text-purple-400"></i>

                                <h3 className="text-2xl font-semibold mb-4">
                                    Game Showcase
                                </h3>

                                <p className="text-gray-400">
                                    Display the games you play in card format so others can quickly
                                    see your gaming preferences and experience.
                                </p>
                            </div>

                            {/* Tags */}
                            <div className="glass-card p-8 feature-card transition-all duration-300">
                                <i className="fas fa-tags text-3xl mb-5 text-purple-400"></i>

                                <h3 className="text-2xl font-semibold mb-4">
                                    Role & Skill Tags
                                </h3>

                                <p className="text-gray-400">
                                    Highlight your gameplay style with tags like Sniper, Support,
                                    Entry Fragger, or In-Game Leader.
                                </p>
                            </div>

                            {/* Achievements */}
                            <div className="glass-card p-8 feature-card transition-all duration-300">
                                <i className="fas fa-trophy text-3xl mb-5 text-purple-400"></i>

                                <h3 className="text-2xl font-semibold mb-4">
                                    Achievements
                                </h3>

                                <p className="text-gray-400">
                                    Showcase ranks, tournament results, esports team experience,
                                    and your biggest gaming accomplishments.
                                </p>
                            </div>

                            {/* Friends */}
                            <div className="glass-card p-8 feature-card transition-all duration-300">
                                <i className="fas fa-user-friends text-3xl mb-5 text-purple-400"></i>

                                <h3 className="text-2xl font-semibold mb-4">
                                    Friend System
                                </h3>

                                <p className="text-gray-400">
                                    Discover gamers, visit profiles, and build meaningful gaming
                                    connections by sending friend requests.
                                </p>
                            </div>

                            {/* Chat */}
                            <div className="glass-card p-8 feature-card transition-all duration-300">
                                <i className="fas fa-comments text-3xl mb-5 text-purple-400"></i>

                                <h3 className="text-2xl font-semibold mb-4">
                                    Real-Time Chat
                                </h3>

                                <p className="text-gray-400">
                                    Communicate instantly with other players. Messaging works even
                                    without being friends.
                                </p>
                            </div>

                        </div>
                    </div>
                </section>

                {/* SEARCH SECTION */}
                <section className="py-24 px-6 bg-gradient-to-b from-gray-900 to-black">

                    <div className="max-w-5xl mx-auto text-center">

                        <h2 className="text-4xl font-bold mb-6">
                            Smart <span className="gradient-text">Player Search</span>
                        </h2>

                        <p className="text-gray-400 text-lg">
                            Easily discover gamers based on their username, the games they
                            play, or specific gameplay roles like Sniper, Duelist, or Support.
                            This allows players and esports teams to quickly find the right
                            talent.
                        </p>

                    </div>

                </section>

                {/* FUTURE VISION */}
                <section className="py-24 px-6 bg-black text-center">

                    <h2 className="text-4xl font-bold mb-6">
                        The Future of <span className="gradient-text">Nexus</span>
                    </h2>

                    <p className="text-gray-400 text-lg max-w-3xl mx-auto">
                        Upcoming updates will introduce a full community experience where
                        gamers can share clips, post gaming highlights, upload strategies,
                        and engage with the gaming community through posts and media.
                    </p>

                </section>

                {/* CTA */}
                <section className="py-28 px-6 bg-gradient-to-b from-black to-gray-900 text-center">

                    <h2 className="text-4xl font-bold mb-6">
                        Join The <span className="gradient-text">Nexus</span>
                    </h2>

                    <p className="text-gray-400 mb-10">
                        Connect with gamers, showcase your skills, and build your gaming
                        network.
                    </p>

                    <Link to="/SignUp">
                        <button className="metallic-button px-10 py-4 rounded-lg text-lg font-medium">
                            Create Your Profile
                        </button>
                    </Link>

                </section>

            </div>
        </>
    );
};

export default LearnMore;