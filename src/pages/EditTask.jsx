import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import { useNavigate, useSearchParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import axios from 'axios'

const EditTask = () => {
    const [arr] = useSearchParams()
    const [data,setData] = useState({
        title: arr.get("title"),
        desc: arr.get("desc"),
        priority: arr.get("priority"),
        status: arr.get("status")
    })
    const nav = useNavigate()
  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />

      <div className="relative flex min-h-[calc(100vh-64px)] justify-center overflow-hidden px-4 py-10">

        {/* Purple Glow */}
        <div className="absolute left-1/2 top-10 h-80 w-80 -translate-x-1/2 rounded-full bg-purple-600/20 blur-3xl"></div>

        {/* Blue Glow */}
        <div className="absolute bottom-10 right-10 h-72 w-72 rounded-full bg-blue-600/10 blur-3xl"></div>

        {/* Main Card */}
        <div className="relative z-10 h-fit w-full max-w-2xl rounded-2xl border border-purple-500/20 bg-slate-900/80 p-6 shadow-2xl shadow-purple-900/20 backdrop-blur-xl sm:p-8">

          {/* Heading */}
          <div className="mb-8 border-b border-slate-700/60 pb-5">
            <h1 className="text-3xl font-bold text-white">
              Edit Task
            </h1>

            <p className="mt-2 text-sm text-slate-400">
              Update your task details below
            </p>
          </div>

          {/* Title */}
          <div className="mb-5">
            <label
              htmlFor="tt"
              className="mb-2 block text-sm font-medium text-slate-300"
            >
              Title
            </label>

            <input
              onChange={(e)=>{
                setData({...data,title:e.target.value})
              }}
              value={data.title}
              type="text"
              id="tt"
              placeholder="Enter task title"
              className="w-full rounded-xl border border-slate-700 bg-slate-800/70 px-4 py-3 text-white placeholder-slate-500 outline-none transition duration-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
            />
          </div>

          {/* Description */}
          <div className="mb-5">
            <label
              htmlFor="des"
              className="mb-2 block text-sm font-medium text-slate-300"
            >
              Description
            </label>

            <textarea
              onChange={(e)=>{
                setData({...data,desc:e.target.value})
              }}
              value={data.desc}
              name=""
              id="des"
              placeholder="Describe your task..."
              rows="5"
              className="w-full resize-none rounded-xl border border-slate-700 bg-slate-800/70 px-4 py-3 text-white placeholder-slate-500 outline-none transition duration-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
            />
          </div>

          {/* Priority & Status */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

            {/* Priority */}
            <div>
              <label
                htmlFor="pr"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Priority
              </label>

              <select
                onChange={(e)=>{
                    setData({...data,priority:e.target.value})
                }}
                value={data.priority}
                name=""
                id="pr"
                className="w-full cursor-pointer rounded-xl border border-slate-700 bg-slate-800/70 px-4 py-3 text-slate-300 outline-none transition duration-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
              >
                <option value="">Select priority</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            {/* Status */}
            <div>
              <label
                htmlFor="st"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Status
              </label>

              <select
                onChange={(e)=>{
                    setData({...data,status:e.target.value})
                }}
                value={data.status}
                name=""
                id="st"
                className="w-full cursor-pointer rounded-xl border border-slate-700 bg-slate-800/70 px-4 py-3 text-slate-300 outline-none transition duration-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
              >
                <option value="">Select status</option>
                <option value="pending">Pending</option>
                <option value="working">Working</option>
                <option value="completed">Completed</option>
              </select>
            </div>

          </div>

          {/* Button */}
          <div className="mt-8 flex gap-5">
            <button
               
              onClick={()=> nav("/")}
              className="w-2/3 rounded-xl bg-transparent border px-6 py-3.5 font-semibold text-white shadow-lg shadow-purple-900/30 transition duration-300 hover:-translate-y-0.5 hover:from-purple-500 hover:to-blue-500 hover:shadow-purple-900/50 active:translate-y-0"
            >
              Cancel
            </button>
            <button
              onClick={()=>{
                if(!data.title || !data.desc || !data.priority || !data.status ){
                   toast.error("Please enter all fields...") 
                   return
                }

                axios.patch(import.meta.env.VITE_BACKEND_URL + `/task/${arr.get("id")}`,data,{withCredentials:true})
                .then((data)=>{
                    console.log(data)
                    nav("/home")
                })
              }}
              className="w-2/3 rounded-xl bg-linear-to-r from-purple-600 to-blue-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-purple-900/30 transition duration-300 hover:-translate-y-0.5 hover:from-purple-500 hover:to-blue-500 hover:shadow-purple-900/50 active:translate-y-0"
            >
              Edit Task
            </button>
          </div>

        </div>
      </div>
    </div>
  )
}

export default EditTask

