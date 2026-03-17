import React from 'react'
import videoLumina from '../src/assets/videoLumina.mp4';
import { Link } from "react-router-dom";
import { useNavigate } from 'react-router-dom';


const App = () => {

  const navigate = useNavigate()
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
      {/* Hero Section */}
      <section
        className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-black to-gray-900 px-6"
        data-id="sujql2p0"
      >
        <div className="absolute inset-0 overflow-hidden" data-id="x3drgfq4">
          <div
            className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-indigo-900 opacity-20 blur-3xl"
            data-id="hqy98qg2"
          />
          <div
            className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-purple-900 opacity-20 blur-3xl"
            data-id="bm434hie"
          />
        </div>
        <div
          className="glass-card max-w-4xl mx-auto p-12 text-center relative z-10"
          data-id="lusd7p88"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6" data-id="ioy5q8cw">
            <span className="gradient-text" data-id="fcj3c76c">
              NEXUS
            </span>{" "}
            — Where{" "}
            <span className="gradient-text" data-id="baskrm2l">
              Gamers
            </span>{" "}
            Connect
          </h1>
          <p
            className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto"
            data-id="twvnorf8"
          >
            A private sanctuary for meaningful connections, curated content, and
            exclusive experiences.
          </p>
          <div
            className="flex flex-col sm:flex-row justify-center gap-4"
            data-id="dw5r9zzo"
          >
            <Link to="/SignUp">
              <button
                className="metallic-button px-8 py-4 rounded-lg text-lg font-medium transition-all duration-300 hover:shadow-xl cursor-pointer"
                data-id="0vepg583"
              >
                Join The Community
              </button>
            </Link>

            <button
              className="glass-card px-8 py-4 rounded-lg text-lg font-medium border border-gray-800 hover:border-indigo-500 transition-all duration-300 cursor-pointer"
              data-id="odwh7mrc"
              onClick={()=>{navigate("/explore/features")}}
            >
              Explore Features
            </button>
          </div>
        </div>
        <div
          className="absolute bottom-10 left-0 right-0 flex justify-center"
          data-id="vtschj84"
        >
          <div className="animate-bounce" data-id="o6e7nqsl">
            <i
              className="fas fa-chevron-down text-2xl text-gray-400"
              data-id="sqn49qiu"
            />
          </div>
        </div>
      </section>
      {/* Features Section */}
      <section
        className="py-20 px-6 bg-gradient-to-b from-gray-900 to-black"
        data-id="tfnv2yie"
      >
        <div className="max-w-7xl mx-auto" data-id="fpbcmkkx">
          <div className="text-center mb-16" data-id="u4sok5rs">
            <h2 className="text-4xl font-bold mb-4" data-id="f6bgqecw">
              Exclusive{" "}
              <span className="gradient-text" data-id="5bcnmfhe">
                Features
              </span>
            </h2>
            <p
              className="text-xl text-gray-400 max-w-3xl mx-auto"
              data-id="9iqzm8dq"
            >
              Designed for gamers who demand more from their social experience
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8" data-id="5w6jewob">
            {/* Feature 1 */}
            <div className="relative" data-id="dvo2sc1u">
              <div className="pulse-halo" data-id="dp5mhrio" />
              <div
                className="glass-card p-8 h-full transition-all duration-300 feature-card"
                data-id="mlis9x6l"
              >
                <div
                  className="w-16 h-16 rounded-lg bg-gradient-to-br from-indigo-700 to-purple-700 flex items-center justify-center mb-6"
                  data-id="gya1luml"
                >
                  <i className="fas fa-users text-2xl" data-id="7vlix25e" />
                </div>
                <h3 className="text-2xl font-bold mb-4" data-id="po5afzgx">
                  Curated Circles
                </h3>
                <p className="text-gray-400" data-id="bavfwukj">
                  Build meaningful connections in private
                  with shared values and interests.
                </p>
              </div>
            </div>
            {/* Feature 2 */}
            <div className="relative" data-id="n93lnypo">
              <div className="pulse-halo" data-id="t2qvvgn6" />
              <div
                className="glass-card p-8 h-full transition-all duration-300 feature-card"
                data-id="5knui2ll"
              >
                <div
                  className="w-16 h-16 rounded-lg bg-gradient-to-br from-indigo-700 to-purple-700 flex items-center justify-center mb-6"
                  data-id="0u0bulmr"
                >
                  <i className="fas fa-gem text-2xl" data-id="pvy6s050" />
                </div>
                <h3 className="text-2xl font-bold mb-4" data-id="z7n6endx">
                  Decorated profiles
                </h3>
                <p className="text-gray-400" data-id="koej2v3h">
                  Explore the games they play, the roles they specialize in, and the achievements they’ve earned. Carefully choose your next gaming partner and team up for your next victory.
                </p>
              </div>
            </div>
            {/* Feature 3 */}
            <div className="relative" data-id="c7qvn1bf">
              <div className="pulse-halo" data-id="99y4n7bn" />
              <div
                className="glass-card p-8 h-full transition-all duration-300 feature-card"
                data-id="0990jf92"
              >
                <div
                  className="w-16 h-16 rounded-lg bg-gradient-to-br from-indigo-700 to-purple-700 flex items-center justify-center mb-6"
                  data-id="7i4aj6ga"
                >
                  <i className="fas fa-shield-alt text-2xl" data-id="zvc4cbyz" />
                </div>
                <h3 className="text-2xl font-bold mb-4" data-id="tn7ds6ww">
                  Absolute Privacy
                </h3>
                <p className="text-gray-400" data-id="vkj097m4">
                  End-to-end encryption and zero advertising ensures your data
                  remains yours alone.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container mx-auto flex flex-col md:flex-row items-center gap-10" data-id="dbzoan7s">

          {/* LEFT SIDE — TEXT */}
          <div className="md:w-1/2 mb-12 md:mb-0 ml-[32px]" data-id="72ljfm7r">
            <h1
              className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight text-white"
              data-id="byn04ecj"
            >
              The Dedicated Platform{" "}
              <span
                className="gradient-text" data-id="w5vtkmfk"
              >
                For Gamers
              </span>
            </h1>

            <p className="text-sm md:text-xl text-gray-300 mb-8 max-w-lg" data-id="r62uq7kx">
              Nexus is a space where gamers connect, socialize, and build meaningful gaming friendships. Discover players with similar interests, explore the games they love, and team up to create unforgettable gaming experiences together.
            </p>

            <div className="flex flex-col sm:flex-row gap-4" data-id="psmsz8an">
              <Link to="/SignUp">
                <button
                  className="gradient-text px-8 py-4 rounded-full hover:shadow-lg hover:shadow-pink-500/30 transition-all text-lg font-medium cursor-pointer"
                  data-id="w5vtkmfk"
                >
                  Sign Up
                </button>
              </Link>
            </div>
          </div>

          {/* RIGHT SIDE — VIDEO */}
          <div className="md:w-1/2 relative" data-id="lwq6sklv">
            <div
              className="neon-border aspect-[1/1.8] w-full max-w-md mx-auto rounded-2xl overflow-hidden"
              data-id="ci06amto"
            >
              <div className="swiper h-full" data-id="ll7d4s5g">
                <div className="swiper-wrapper" data-id="4cb3nkwk">
                  <div
                    className="swiper-slide bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center"
                    data-id="w5hqf1ew"
                  >
                    <video
                      controls={false}
                      muted
                      autoPlay
                      loop
                      className="object-cover w-full h-[90vh]"
                      data-id="7qwdmvqo"
                    >
                      <source src={videoLumina} type="video/mp4" />
                    </video>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>









      {/* CTA Section */}
      <section
        className="py-32 px-6 bg-gradient-to-b from-black to-gray-900"
        data-id="50cvgdde"
      >
        <div className="max-w-4xl mx-auto text-center" data-id="fh04ioqp">
          <h2 className="text-5xl font-bold mb-6" data-id="rn56c4w5">
            Ready to{" "}
            <span className="gradient-text" data-id="w5vtkmfk">
              Explore
            </span>{" "}
            A Society Full Of{" "}
            <span className="gradient-text" data-id="w5vtkmfk">
              Gamers
            </span> 
          </h2>
          <p
            className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto"
            data-id="xhf0jxd6"
          >
            Join our community today and experience NEXUS.
          </p>
          <div
            className="flex flex-col sm:flex-row justify-center gap-4 w-fit ml-[28vw] md:ml-[20vw]"
            data-id="u72hddh4"
          >
            <Link to="/SignUp">
              <button
                className="metallic-button px-3 w-fit md:px-8 py-4 rounded-lg text-lg font-medium transition-all duration-300 hover:shadow-xl cursor-pointer"
                data-id="fz72u6o3"
              >
                Sign Up
              </button>
            </Link>
            <button
              className="glass-card px-3 w-fit md:px-8 py-4 rounded-lg text-lg font-medium border border-gray-800 hover:border-indigo-500 transition-all duration-300 cursor-pointer"
              data-id="7u5vcwya"
              onClick={()=>{navigate("/explore/features")}}
            >
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-black" data-id="4evlpeze">
        <div className="max-w-7xl mx-auto" data-id="lm9cqr1c">
          <div
            className="flex flex-col md:flex-row justify-between items-center"
            data-id="p01tvf8r"
          >
            <div className="mb-8 md:mb-0" data-id="bomv5fd3">
              <h2 className="text-3xl font-bold gradient-text" data-id="spc8vrkh">
                NEXUS
              </h2>
              <p className="text-gray-500 mt-2" data-id="7ta9srt2">
                Place Where Gamers Unite
              </p>
            </div>
      
          </div>
          <div
            className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center"
            data-id="lhs5yo1g"
          >
            <p className="text-gray-500 mb-4 md:mb-0" data-id="37jkx3jc">
              © 2025 NEXUS. All rights reserved.
            </p>
            <div>
              <div className="text-lg font-bold gradient-text">Creator</div>
              <div className="text-sm text-gray-400">Tanishq Dey</div>
            </div>
          </div>
        </div>
      </footer>
      {/* Scripts */}
    </>
  )
}

export default App
