import React from 'react'
import { Link } from 'react-router-dom'
import './nav.css'
export default function Navbar() {
  function handleLogout(){
    localStorage.removeItem("token")
    alert("logout success")
  }
  return (
    <div className="nav-section">
        <Link to="/">Home</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/about">About</Link>  
        <Link to="/adddoctor">Add Doctor</Link>
        <Link to="/login">Login</Link>
        <button onClick={handleLogout}>Logout</button>
    </div>
  )
}
