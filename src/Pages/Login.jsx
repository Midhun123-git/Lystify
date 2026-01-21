import React, { useState } from "react";
import { MdFacebook } from "react-icons/md";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  // --- Email/Password Login ---
  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });

      // Save token and user info
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      alert("Login Successful!");
      navigate("/NewTask");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Login failed");
    }
  };

  // --- Google OAuth ---
  const handleGoogleLogin = () => {
    window.location.href = 
      "http://localhost:5000/api/auth/google"; // backend route
  };

  // --- Facebook OAuth ---
  const handleFacebookLogin = () => {
    window.location.href = 
      "http://localhost:5000/api/auth/facebook"; // backend route
  };

  // --- Apple OAuth ---
  const handleAppleLogin = () => {
    window.location.href = 
      "http://localhost:5000/api/auth/apple"; // backend route
  };

  return (
    <div className="relative w-full min-h-screen overflow-x-hidden">
      {/* Header */}
      <header className="flex flex-row justify-between mt-5 items-center sm:w-full w-full border-b border-gray-300 pb-1">
        <div className="flex flex-row gap-3 items-center">
          <div className="ml-2 sm:ml-10">
            <svg width="59" height="60" viewBox="0 0 59 60" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M58.1923 30.0445C58.1923 45.6847 35.1464 59.3982 19.5062 59.3982C3.8661 59.3982 0.322408 46.7193 0.322408 31.0792C0.322408 15.439 -3.12361 0 12.5165 0C28.1567 0 58.1923 14.4044 58.1923 30.0445Z" fill="#1877F2"/>
              <path d="M36.8831 27.6991H16.8831V36.6991C16.8831 37.4947 17.1992 38.2578 17.7618 38.8204C18.3244 39.383 19.0875 39.6991 19.8831 39.6991H33.8831C34.6788 39.6991 35.4418 39.383 36.0044 38.8204C36.567 38.2578 36.8831 37.4947 36.8831 36.6991V27.6991ZM21.8831 25.6991C21.6179 25.6991 21.3635 25.5937 21.176 25.4062C20.9885 25.2187 20.8831 24.9643 20.8831 24.6991V20.6991C20.8831 20.4339 20.9885 20.1795 21.176 19.992C21.3635 19.8044 21.6179 19.6991 21.8831 19.6991C22.1483 19.6991 22.4027 19.8044 22.5902 19.992C22.7778 20.1795 22.8831 20.4339 22.8831 20.6991V24.6991C22.8831 24.9643 22.7778 25.2187 22.5902 25.4062C22.4027 25.5937 22.1483 25.6991 21.8831 25.6991ZM31.8831 25.6991C31.6179 25.6991 31.3635 25.5937 31.176 25.4062C30.9885 25.2187 30.8831 24.9643 30.8831 24.6991V20.6991C30.8831 20.4339 30.9885 20.1795 31.176 19.992C31.3635 19.8044 31.6179 19.6991 31.8831 19.6991C32.1483 19.6991 32.4027 19.8044 32.5902 19.992C32.7778 20.1795 32.8831 20.4339 32.8831 20.6991V24.6991C32.8831 24.9643 32.7778 25.2187 32.5902 25.4062C32.4027 25.5937 32.1483 25.6991 31.8831 25.6991Z" fill="white"/>
            </svg>
          </div>
          <p className="font-[700] text-[#000000] text-[34px]">Listify</p>
        </div>
        <div className="flex flex-row lg:gap-24 gap-3 mr-1 sm:mr-8">
          <p className="text-[#000000] font-[400] text-[14px] cursor-pointer">About Us</p>
          <p className="text-[#000000] font-[400] text-[14px] cursor-pointer">Contact</p>
        </div>
      </header>

      {/* Main */}
      <main className="flex justify-center relative z-10 px-4">
        <div className="w-full lg:w-[822px] min-h-[783px] bg-[#F8F9FACC] mt-6 rounded-[55px] flex flex-col shadow-md sm:px-4">
          <div className="flex flex-col mt-20 items-center">
            <p className="text-[#1877F2] font-[700] text-[24px]">Login</p>
            <p className="text-[#1D2220] font-[300] text-[16px] font-poppins mt-3 text-center">
              Welcome ! Sign in using your social <br />
              <span className="ml-3">account or email to continue us</span>
            </p>

            <div className="flex gap-7 w-[198px] h-[51px] mt-8">
              <MdFacebook size={51} className="text-blue-600 cursor-pointer" onClick={handleFacebookLogin} />
              <FcGoogle size={51} className="cursor-pointer" onClick={handleGoogleLogin} />
              <FaApple size={51} className="cursor-pointer" onClick={handleAppleLogin} />
            </div>

            {/* Email Login */}
            <div className="mt-10 flex flex-col items-center">
              <input
                type="email"
                placeholder="Email"
                className="border-b w-full sm:w-[422px] pb-2 mb-16 outline-none"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <div className="relative w-full sm:w-[422px] mb-16">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  className="border-b w-full pb-2 outline-none pr-10"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <span
                  className="absolute right-2 top-1 cursor-pointer text-gray-600"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
                </span>
              </div>

              <div className="flex justify-center">
                <button
                  onClick={handleLogin}
                  className="w-[231px] h-[64px] shadow-md rounded-[12px] flex items-center justify-center text-[#000000] font-[500] cursor-pointer"
                >
                  Login
                </button>
              </div>
            </div>

          </div>
        </div>
      </main>

      {/* Background SVG */}
      <svg width="1440" height="873" className='absolute top-0 hidden lg:block' viewBox="0 0 1440 873" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* ... keep your full SVG as-is ... */}
      </svg>
    </div>
  );
};

export default Login;
