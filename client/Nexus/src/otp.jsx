import { useState, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom";

const Otp = () => {
    const [hide, SetHide] = useState(false)
    const [email, SetEmail] = useState("")
    const [otp, SetOtp] = useState("")
    const [notification,SetNotification] = useState("")
    const navigate = useNavigate()


    async function SendOtp() {
        const API_URL = import.meta.env.VITE_SERVER_PORT;

        const res = await fetch(`http://localhost:${API_URL}/api/sotp/sendOtp`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                email: email
            }),
        });

        const data = await res.json()

        if (!res.ok) {
            SetNotification("Wrong E-mail entered !");

            // Clear message after 4 seconds
            setTimeout(() => SetNotification(""), 3000);
        }
        else{
        SetHide(true);
        }

    }



    async function verifyOtp() {
        const API_URL = import.meta.env.VITE_SERVER_PORT;

        const res = await fetch(`http://localhost:${API_URL}/api/votp/verifyOtp`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                email: email,
                otp: otp
            }),
        });
        SetOtp("")
        //SetEmail("");   --- agr yeh rahega then verifyOtp ekbar kaam krne ke baad email udd jayega so backend next time otp check nahi krpayega .
        const data = await res.json();
        //console.log(data);

        if (!res.ok) {
            SetNotification("Wrong OTP entered !");

            // Clear message after 4 seconds
            setTimeout(() => SetNotification(""), 3000);
        }
        else {
            localStorage.setItem("userId", data.data._id)
            const userId = localStorage.getItem("userId")
            navigate(`/profile/${userId}`)

        }
    }


    return (
        <>
            <meta charSet="UTF-8" data-id="19ppgy8u" />
            <meta
                name="viewport"
                content="width=device-width, initial-scale=1.0"
                data-id="fpl3aj2s"
            />
            <title data-id="4o3xzids">OTP Verification</title>
            <link
                rel="stylesheet"
                href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
                data-id="gu95s0c4"
            />
            <style
                data-id="t1y5tfiq"
                dangerouslySetInnerHTML={{
                    __html:
                        "\n    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');\n    \n    body {\n      font-family: 'Inter', sans-serif;\n      background-color: #0a0a0a;\n      color: #f5f5f5;\n      overflow-x: hidden;\n    }\n    \n    .glass-card {\n      backdrop-filter: blur(16px) saturate(180%);\n      -webkit-backdrop-filter: blur(16px) saturate(180%);\n      background-color: rgba(26, 26, 26, 0.65);\n      border-radius: 12px;\n      border: 1px solid rgba(255, 255, 255, 0.08);\n    }\n    \n    .gradient-text {\n      background: linear-gradient(90deg, #7F00FF 0%, #E100FF 100%);\n      -webkit-background-clip: text;\n      background-clip: text;\n      color: transparent;\n    }\n    \n    .metallic-button {\n      background: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%);\n      border: 1px solid rgba(255,255,255,0.1);\n      box-shadow: 0 8px 32px rgba(127, 0, 255, 0.25);\n      position: relative;\n      overflow: hidden;\n    }\n    \n    .metallic-button::before {\n      content: '';\n      position: absolute;\n      top: -50%;\n      left: -50%;\n      width: 200%;\n      height: 200%;\n      background: linear-gradient(\n        to bottom right,\n        rgba(255,255,255,0) 0%,\n        rgba(255,255,255,0.1) 50%,\n        rgba(255,255,255,0) 100%\n      );\n      transform: rotate(30deg);\n      transition: all 0.3s ease;\n    }\n    \n    .metallic-button:hover::before {\n      left: 100%;\n    }\n    \n    .input-field {\n      background-color: rgba(20, 20, 20, 0.5);\n      border: 1px solid rgba(255, 255, 255, 0.1);\n      transition: all 0.3s ease;\n    }\n    \n    .input-field:focus {\n      border-color: #7F00FF;\n      box-shadow: 0 0 0 3px rgba(127, 0, 255, 0.2);\n    }\n    \n    .input-field:hover {\n      border-color: rgba(255, 255, 255, 0.2);\n    }\n\n    .floating {\n      animation: floating 6s ease-in-out infinite;\n    }\n\n    @keyframes floating {\n      0% { transform: translateY(0px); }\n      50% { transform: translateY(-15px); }\n      100% { transform: translateY(0px); }\n    }\n\n    .pulse {\n      animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;\n    }\n\n    @keyframes pulse {\n      0%, 100% { opacity: 1; }\n      50% { opacity: 0.5; }\n    }\n  "
                }}
            />

            <div
                className={`${!hide ? "glass-card max-w-md w-full p-8 md:p-10 relative z-10 transform transition-all duration-500 hover:scale-[1.01] ml-[550px] mt-[180px] h-[60vh] w-[50vw]" : "hidden"}`}
                data-id="dgcxflf3"
            >
                <h1
                    className="text-3xl font-bold gradient-text z-20 mt-[30px] ml-[60px]"
                    data-id="tahp250d"
                >
                    OTP Verification
                </h1>
                <div id="emailSection" data-id="554xby6l">
                    <div className="mt-8" data-id="ys8x8fhe">
                        <label
                            htmlFor="email"
                            className="text-gray-400 hover:text-white transition z-20 "
                            data-id="uk3rk3w1"
                        >
                            Email Address
                        </label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => { SetEmail(e.target.value) }}
                            placeholder="Enter your email"
                            className="mt-6 w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            data-id="pt0rhh32"
                        />
                    </div>
                    <button
                        id="getOtpBtn"
                        className="mt-12 w-full bg-purple-600 text-white font-bold text-2xl py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
                        data-id="8afeobrw"
                        onClick={SendOtp}
                    >
                        Get OTP
                    </button>
                    {notification && (
                    <div className="bottom-12 left-1/2 ml-[6vw] mt-[10px] transform-translate-x-1/2 z-50 bg-red-600 text-white px-6 py-3 rounded-lg shadow-lg text-sm font-bold animate-bounce w-[20vw] p-auto">
                        {notification}
                    </div>
                )}
                </div>
            </div>
            <div
                className={`${hide ? "glass-card max-w-md w-full p-8 md:p-10 relative z-10 transform transition-all duration-500 hover:scale-[1.01] ml-[550px] mt-[180px] h-[60vh] w-[50vw]" : "hidden"}`}
                data-id="dgcxflf3"
            >
                <h1
                    className="text-3xl font-bold gradient-text z-20 mt-[30px] ml-[60px]"
                    data-id="tahp250d"
                >
                    OTP Verification
                </h1>
                <div id="emailSection" data-id="554xby6l">
                    <div className="mt-8" data-id="ys8x8fhe">
                        <label
                            htmlFor="email"
                            className="ml-[75px] text-gray-400 hover:text-white transition z-20 text-sm"
                            data-id="uk3rk3w1"
                        >
                            Enter OTP Sent To Your Email Id
                        </label>
                        <input
                            type="otp"
                            id="otp"
                            value={otp}
                            onChange={(e) => { SetOtp(e.target.value) }}
                            placeholder="Enter OTP"
                            className="mt-10 w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            data-id="pt0rhh32"
                        />
                    </div>
                    <button
                        id="getOtpBtn"
                        className="mt-6 w-full bg-purple-600 text-white font-bold text-2xl py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
                        data-id="8afeobrw"
                        onClick={verifyOtp}

                    >
                        Verify
                    </button>
                    {notification && (
                    <div className="bottom-12 left-1/2 ml-[6vw] mt-[10px] transform-translate-x-1/2 z-50 bg-red-600 text-white px-6 py-3 rounded-lg shadow-lg text-sm font-bold animate-bounce w-[20vw] p-auto">
                        {notification}
                    </div>
                )}
                </div>
            </div>

        </>
    )
}

export default Otp;