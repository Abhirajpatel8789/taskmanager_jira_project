import React, { useRef, useState } from 'react'
import { useUserContext } from '../Utils/UserContextProvider'
import Navbar from '../components/Navbar'
import axios from 'axios'

const Profile = () => {
  
  const [image,setImage] = useState("")

  const { data } = useUserContext()
  const ipRef = useRef()

  const {
    firstName,
    lastName,
    username,
    profilePicture
  } = data

  return (
      <div className="min-h-screen bg-slate-950 px-4 py-6">
        <Navbar/>
      {/* Background Glow */}
      <div className="pointer-events-none fixed left-1/4 top-20 h-60 w-60 rounded-full bg-purple-600/20 blur-3xl"></div>

      <div className="pointer-events-none fixed bottom-6 right-10 h-60 w-60 rounded-full bg-blue-600/10 blur-3xl"></div>

      {/* Profile Card */}
      <div className="relative z-10 mx-auto w-full max-w-xl">

        <div className="overflow-hidden rounded-3xl border border-purple-500/20 bg-slate-900/80 shadow-2xl shadow-purple-950/30 backdrop-blur-xl">

          {/* Cover */}
          <div className="relative h-36 bg-linear-to-r from-purple-700 via-purple-600 to-blue-600">

            {/* Decorative circles */}
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/10"></div>
            <div className="absolute -bottom-16 left-10 h-32 w-32 rounded-full bg-white/5"></div>

          </div>

          {/* Profile Content */}
          <div className="relative px-6 pb-8 sm:px-8">

            {/* Profile Image */}
            <div className="-mt-16 mb-5 flex justify-center">
              <div className="rounded-full border-4 border-slate-900 bg-slate-900 p-1 shadow-xl shadow-purple-900/40">

                <img
                  onClick={()=>{
                    ipRef.current.click()
                  }}
                  src={
                    image || profilePicture ||
                    "https://i.pinimg.com/236x/5a/bd/98/5abd985735a8fd4adcb0e795de6a1005.jpg?nii=t"
                  }
                  alt="Profile"
                  className="h-28 w-28 rounded-full object-cover"
                />

                <input
                 onChange={(e)=>{
                    setImage(URL.createObjectURL(e.target.files[0]))

                    const fd = new FormData()

                    fd.append("file",e.target.files[0])
                    fd.append("upload_preset","jiraproject")
                    axios.post("https://api.cloudinary.com/v1_1/eu6jhkxl/image/upload",fd)
                    .then((res)=>{
                
                      axios.patch(import.meta.env.VITE_BACKEND_URL + "/user/change-pp",{profilePicture:res.data.secure_url},{withCredentials:true})
                      .then((res)=>{
                        console.log(res);
                        
                      })
                      
                    })
                 }}
                 accept='image/*' 
                 type="file" 
                 className='hidden' 
                 ref={ipRef}
                />

              </div>
            </div>

            {/* User Info */}
            <div className="text-center">

              <h2 className="text-2xl font-bold text-white">
                {firstName} {lastName}
              </h2>

              <p className="mt-1 text-sm font-medium text-purple-400">
                @{username}
              </p>

              <div className="mx-auto mt-5 h-px w-full bg-slate-800"></div>

              {/* Profile Details */}
              <div className="mt-6 grid grid-cols-2 gap-4">

                <div className="rounded-xl border border-slate-800 bg-slate-800/40 p-4">
                  <p className="text-xs text-slate-500">
                    First Name
                  </p>

                  <p className="mt-1 font-medium text-slate-200">
                    {firstName}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-800/40 p-4">
                  <p className="text-xs text-slate-500">
                    Last Name
                  </p>

                  <p className="mt-1 font-medium text-slate-200">
                    {lastName}
                  </p>
                </div>

              </div>

              {/* Button */}
              <button
                className="mt-6 w-full rounded-xl bg-linear-to-r from-purple-600 to-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-purple-900/30 transition duration-300 hover:-translate-y-0.5 hover:from-purple-500 hover:to-blue-500 hover:shadow-purple-900/50 active:translate-y-0"
              >
                Edit Profile
              </button>

            </div>

          </div>
        </div>

      </div>
    </div>
  )
}

export default Profile
