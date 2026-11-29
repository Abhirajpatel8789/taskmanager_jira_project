import React, { useEffect } from 'react'
import { useUserContext } from '../Utils/UserContextProvider'
import { Navigate, Outlet, useNavigate } from 'react-router-dom'
import axios from 'axios'

const ProtectedRoutes = () => {
    const {data, setData} = useUserContext()
    const nav = useNavigate()

    useEffect(()=>{
        async function getData(){

            try {
                const response = await axios.get(import.meta.env.VITE_BACKEND_URL + "/user/get-user-data",{withCredentials:true})
                setData(response.data.data)
                
            } catch (error) {
                nav("/login")
            }
        }

        getData()
    },[])

    if(!data){
        return <h1>Loding...</h1>
    }
     return <Outlet/>
    
    
}

export default ProtectedRoutes
