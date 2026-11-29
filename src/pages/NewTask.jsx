import axios from "axios";
import React, { useRef } from "react";
import toast from "react-hot-toast";
import Navbar from "../components/Navbar";

const NewTask = () => {
    const titleRef = useRef()
    const descRef = useRef()
    const priorityRef = useRef()
    const statusRef = useRef()
  return (
    <div>
    <Navbar/>
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4 py-10">

      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-purple-600/20 blur-3xl" />

        <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />

        <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/10 blur-3xl" />
      </div>

      {/* Main Card */}
      <div className="relative w-full max-w-lg">

        <div className="rounded-3xl border border-white/10 bg-white/[0.07] p-8 shadow-2xl shadow-black/40 backdrop-blur-2xl sm:p-10">

          {/* Logo / Icon */}
          <div className="mb-6 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-purple-500 to-blue-500 shadow-xl shadow-purple-500/25">

              <svg
                className="h-8 w-8 text-white"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 4v16m8-8H4"
                />
              </svg>

            </div>
          </div>

          {/* Heading */}
          <div className="text-center">
            <h1 className="text-3xl font-bold tracking-tight text-white">
              Create New Task
            </h1>

            <p className="mt-2 text-sm text-slate-400">
              Add a new task to your workspace
            </p>
          </div>

          {/* Form */}
          <div className="mt-8 space-y-5">

            {/* Title */}
            <div>
              <label
                htmlFor="tt"
                className="mb-2 block text-sm font-medium text-slate-200"
              >
                Task Title
              </label>

              <div className="relative">

                {/* Icon */}
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                  <svg
                    className="h-5 w-5 text-slate-500"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 5a2 2 0 012-2h12a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V5z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8 8h8M8 12h8M8 16h5"
                    />
                  </svg>
                </div>

                <input
                  ref={titleRef}
                  type="text"
                  id="tt"
                  placeholder="Enter task title..."
                  className="w-full rounded-xl border border-white/10 bg-white/5 py-3.5 pl-12 pr-4 text-white placeholder-slate-500 outline-none transition-all duration-200 focus:border-purple-500 focus:bg-white/8 focus:ring-4 focus:ring-purple-500/10"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label
                htmlFor="de"
                className="mb-2 block text-sm font-medium text-slate-200"
              >
                Description
              </label>

              <div className="relative">

                {/* Icon */}
                <div className="pointer-events-none absolute left-0 top-0 flex pt-3.5 pl-4">
                  <svg
                    className="h-5 w-5 text-slate-500"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 6a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8 9h8M8 13h6M8 17h4"
                    />
                  </svg>
                </div>

                <textarea
                  ref={descRef}
                  id="de"
                  placeholder="Describe your task..."
                  rows="3"
                  className="w-full resize-none rounded-xl border border-white/10 bg-white/5 py-3.5 pl-12 pr-4 text-white placeholder-slate-500 outline-none transition-all duration-200 focus:border-purple-500 focus:bg-white/8 focus:ring-4 focus:ring-purple-500/10"
                />
              </div>
            </div>

            {/* Priority */}
            <div>
              <label
                htmlFor="p"
                className="mb-2 block text-sm font-medium text-slate-200"
              >
                Priority
              </label>

              <div className="relative">

                {/* Icon */}
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                  <svg
                    className="h-5 w-5 text-slate-500"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 19V5a2 2 0 012-2h11l3 3v13a2 2 0 01-2 2H6a2 2 0 01-2-2z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8 7h8M8 11h8"
                    />
                  </svg>
                </div>

                <select
                  ref={priorityRef}
                  name=""
                  id="p"
                  defaultValue=""
                  className="w-full cursor-pointer appearance-none rounded-xl border border-white/10 bg-white/5 py-3.5 pl-12 pr-4 text-slate-300 outline-none transition-all duration-200 focus:border-purple-500 focus:bg-white/8 focus:ring-4 focus:ring-purple-500/10"
                >
                  <option value="" disabled className="bg-slate-900">
                    Select priority
                  </option>

                  <option value="low" className="bg-slate-900">
                    Low
                  </option>

                  <option value="medium" className="bg-slate-900">
                    Medium
                  </option>

                  <option value="high" className="bg-slate-900">
                    High
                  </option>
                </select>

                {/* Arrow */}
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4">
                  <svg
                    className="h-4 w-4 text-slate-500"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 9l6 6 6-6"
                    />
                  </svg>
                </div>

              </div>
            </div>

            {/* Status */}
            <div>
              <label
                htmlFor="s"
                className="mb-2 block text-sm font-medium text-slate-200"
              >
                Status
              </label>

              <div className="relative">

                {/* Icon */}
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                  <svg
                    className="h-5 w-5 text-slate-500"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8 12l2.5 2.5L16 9"
                    />
                  </svg>
                </div>

                <select
                  ref={statusRef}
                  name=""
                  id="s"
                  defaultValue=""
                  className="w-full cursor-pointer appearance-none rounded-xl border border-white/10 bg-white/5 py-3.5 pl-12 pr-4 text-slate-300 outline-none transition-all duration-200 focus:border-purple-500 focus:bg-white/8 focus:ring-4 focus:ring-purple-500/10"
                >
                  <option value="" disabled className="bg-slate-900">
                    Select status
                  </option>

                  <option value="pending" className="bg-slate-900">
                    Pending
                  </option>

                  <option value="working" className="bg-slate-900">
                    Working
                  </option>

                  <option value="completed" className="bg-slate-900">
                    Completed
                  </option>
                </select>

                {/* Arrow */}
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4">
                  <svg
                    className="h-4 w-4 text-slate-500"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 9l6 6 6-6"
                    />
                  </svg>
                </div>

              </div>
            </div>

            {/* Add Task Button */}
            <button
              onClick={()=>{
                if(!titleRef || !descRef || !priorityRef || !statusRef){
                   toast.error("please enter all fileds")
                   return
                }

                axios.post(import.meta.env.VITE_BACKEND_URL + "/task/create",{
                    title: titleRef.current.value,
                    desc: descRef.current.value,
                    priority: priorityRef.current.value,
                    status: statusRef.current.value
                },{withCredentials:true})
                .then((res)=>{
                    titleRef.current.value = ""
                    descRef.current.value = ""
                    priorityRef.current.value = ""
                    statusRef.current.value = ""

                    toast.success("Task Created Successfull")
                })
                
              }}

              type="button"
              className="group relative mt-2 w-full overflow-hidden rounded-xl bg-linear-to-r from-purple-600 to-blue-600 py-3.5 font-semibold text-white shadow-lg shadow-purple-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-purple-600/30 active:translate-y-0 cursor-pointer"
            >
              <span className="relative z-10">
                + Add Task
              </span>

              <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </button>

          </div>
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-slate-600">
          Organize your work • Stay productive
        </p>

      </div>
    </div>
    </div>
  );
};

export default NewTask;

