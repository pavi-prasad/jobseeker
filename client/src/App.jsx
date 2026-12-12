import React from 'react'
import Register from './pages/Register'
import { Routes,Route } from 'react-router-dom'
import Login from './pages/Login'
import Home from './pages/Home'
import Employerpage from './pages/Employerpage'
import Navbar from './components/Navbar'
import ProtectedRoutes from './components/ProtectedRoutes'


const App = () => {
  return (
    <div>
      <Navbar/>

      <Routes>
        <Route path = '/' element={<ProtectedRoutes> <Home/></ProtectedRoutes>}/>
        <Route path = '/register' element={<Register/>}/>
        <Route path = '/login' element={<Login/>}/>
      </Routes>
      
    </div>
  )
}

export default App
