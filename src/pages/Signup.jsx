import React, { useState } from 'react'
import axios from "axios"
import {useNavigate} from "react-router-dom"

const Signup = () => {
  const nav = useNavigate()
  const [userData, setUserData] = useState({
    firstName: "Abhishek",
    lastName: "Kumar",
    username: "Abhirajpatel",
    email: "ark12@gmail.com",
    DOB: "2026-08-09",
    gender: "male",
    password: "abcdefgh"
  })

  function inputChandeHandler(e) {
    setUserData({
      ...userData,
      [e.target.name]: e.target.value
    })
  }

  function btnChangeHandler (){
    console.log("ok")
    if(userData.firstName && userData.lastName && userData.username && userData.email && userData.DOB && userData.gender && userData.password){
      axios.post(import.meta.env.VITE_BACKEND_URL + "/user/signup",userData)
      .then((res)=>{
        console.log(res);
      })
    }
  }

  console.log(userData)

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-blue-950 to-indigo-950 flex items-center justify-center px-4 py-10">

      {/* Background glow */}
      <div className="absolute top-20 left-10 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl"></div>
      <div className="absolute bottom-10 right-10 h-72 w-72 rounded-full bg-purple-500/20 blur-3xl"></div>

      <div className="relative w-full max-w-2xl">

        {/* Card */}
        <div className="rounded-3xl border border-white/10 bg-white/10 p-8 shadow-2xl backdrop-blur-2xl sm:p-10">

          {/* Header */}
          <div className="mb-8 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/30">
              <svg
                className="h-8 w-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Create your account
            </h1>

            <p className="mt-2 text-sm text-slate-300">
              Join us today and get started in just a few steps.
            </p>
          </div>

          {/* Form */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

            {/* First Name */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-200">
                First Name
              </label>

              <input
                value={userData.firstName}
                onChange={(e) => inputChandeHandler(e)}
                name="firstName"
                type="text"
                placeholder="John"
                className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-white placeholder-slate-400 outline-none transition duration-200 focus:border-blue-400 focus:bg-white/15 focus:ring-4 focus:ring-blue-500/10"
              />
            </div>

            {/* Last Name */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-200">
                Last Name
              </label>

              <input
                value={userData.lastName}
                onChange={(e) => inputChandeHandler(e)}
                name="lastName"
                type="text"
                placeholder="Doe"
                className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-white placeholder-slate-400 outline-none transition duration-200 focus:border-blue-400 focus:bg-white/15 focus:ring-4 focus:ring-blue-500/10"
              />
            </div>

            {/* Username */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-200">
                Username
              </label>

              <input
                value={userData.username}
                onChange={(e) => inputChandeHandler(e)}
                name="username"
                type="text"
                placeholder="@johndoe"
                className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-white placeholder-slate-400 outline-none transition duration-200 focus:border-blue-400 focus:bg-white/15 focus:ring-4 focus:ring-blue-500/10"
              />
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-200">
                Email Address
              </label>

              <input
                value={userData.email}
                onChange={(e) => inputChandeHandler(e)}
                name="email"
                type="email"
                placeholder="john@example.com"
                className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-white placeholder-slate-400 outline-none transition duration-200 focus:border-blue-400 focus:bg-white/15 focus:ring-4 focus:ring-blue-500/10"
              />
            </div>

            {/* DOB */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-200">
                Date of Birth
              </label>

              <input
                value={userData.DOB}
                onChange={(e) => inputChandeHandler(e)}
                name="DOB"
                type="date"
                className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none transition duration-200 focus:border-blue-400 focus:bg-white/15 focus:ring-4 focus:ring-blue-500/10 scheme-dark"
              />
            </div>

            {/* Gender */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-200">
                Gender
              </label>

              <select
                value={userData.gender}
                onChange={(e) => {
                  inputChandeHandler(e)
                }}
                name="gender"
                className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none transition duration-200 focus:border-blue-400 focus:bg-white/15 focus:ring-4 focus:ring-blue-500/10"
              >
                <option value="" className="bg-slate-900">
                  Select gender
                </option>

                <option value="male" className="bg-slate-900">
                  Male
                </option>

                <option value="female" className="bg-slate-900">
                  Female
                </option>

                <option value="other" className="bg-slate-900">
                  Other
                </option>
              </select>
            </div>

            {/* Password */}
            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-200">
                Password
              </label>

              <input
                value={userData.password}
                onChange={(e) => inputChandeHandler(e)}
                name="password"
                type="password"
                placeholder="••••••••"
                className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-white placeholder-slate-400 outline-none transition duration-200 focus:border-blue-400 focus:bg-white/15 focus:ring-4 focus:ring-blue-500/10"
              />
            </div>

            {/* Signup Button */}
            <div className="sm:col-span-2 pt-2">
              <button
                onClick={btnChangeHandler}
                className="group relative w-full overflow-hidden rounded-xl bg-linear-to-r from-blue-500 to-indigo-600 py-3.5 font-semibold text-white shadow-lg shadow-blue-500/25 transition-all duration-300 hover:scale-[1.01] hover:from-blue-400 hover:to-indigo-500 hover:shadow-xl hover:shadow-blue-500/30 active:scale-[0.98]"
              >
                <span className="relative z-10">
                  Create Account
                </span>
              </button>
            </div>

          </div>

          {/* Footer */}
          <p className="mt-7 text-center text-sm text-slate-400">
            Already have an account?{" "}
            <span onClick={()=> nav("/login")} className="cursor-pointer font-semibold text-blue-400 transition hover:text-blue-300">
              Login
            </span>
          </p>

        </div>

        {/* Bottom text */}
        <p className="mt-5 text-center text-xs text-slate-500">
          By creating an account, you agree to our Terms & Privacy Policy.
        </p>

      </div>
    </div>
  )
}

export default Signup
