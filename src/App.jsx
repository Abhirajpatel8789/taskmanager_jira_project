import React from 'react'
import {Routes,Route} from "react-router-dom"
import Signup from './pages/Signup'
import Login from './pages/Login'
import Home from './pages/Home'
import ProtectedRoutes from './pages/ProtectedRoutes'
import { UserContextProvider } from './Utils/UserContextProvider'
import NewTask from './pages/NewTask'
import {Toaster} from 'react-hot-toast'
import EditTask from './pages/EditTask'
import Profile from './pages/Profile'

const App = () => {
  return (
    <UserContextProvider>
    <div>
      
      <Toaster/>
      <Routes>
         <Route path='/signup' element={<Signup/>}/>
         <Route path='/login' element={<Login/>}/>
         <Route path='/' element={<ProtectedRoutes/>}>
          <Route path='/' element={<Home/>}/>
          <Route path='/home' element={<Home/>}/>
          <Route path='/new' element={<NewTask/>}/>
          <Route path='/edit' element={<EditTask/>}/>
          <Route path='/profile' element={<Profile/>}/>
         </Route>
      </Routes>
    </div>
    </UserContextProvider>
  )
}

export default App
