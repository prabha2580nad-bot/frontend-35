import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Home'
import About from './About'
import Contact from './Contact'
import Navbar from './Navbar'
import AddDoctor from './AddDoctor'
import DoctorDetails from './DoctorDetails'
// import EditDoctor from './EditDoctor'
import LoginPage from './LoginPage'
import ProtectedRoute from './ProtectedRoute'
import EditDoctor from './EditDoctor'
export default function App() {
  let isLogin = false;
  return (
    <div>
      <BrowserRouter>
      
      <Navbar/>
      <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/about" element={<About/>} />


          <Route path="/contact" element={<Contact/>} />
          {/* <Route path="/adddoctor" element={ isLogin ? <AddDoctor/> : <h1>Please log in first</h1> } /> */}
          {/* <Route path="/doctors/:id" element={<DoctorDetails/>} /> */}
          {/* <Route path="/doctors/:id/edit" element={<EditDoctor/>} /> */}
          <Route path="/login" element={<LoginPage/>} />
          <Route path="/adddoctor" element={ <ProtectedRoute><AddDoctor/></ProtectedRoute> } />
          <Route path="/doctors/:id" element={<DoctorDetails/>} />
          <Route path="/edit/:id" element={<ProtectedRoute><EditDoctor/></ProtectedRoute>} />

      </Routes>
      
      </BrowserRouter>

      
    </div>
  )
}