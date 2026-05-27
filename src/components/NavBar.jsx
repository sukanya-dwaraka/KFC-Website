import React from 'react'
import logo from "/logo.webp"

const NavBar = () => {
  return (
    <div className="navbar">
      <img src={logo} alt=""/>
      <ul className="nav-ele">
        <li>MENU</li>
        <li>LOCATION</li>
        <li>ABOUT</li>
        <li>CONTACT</li>
      </ul>
      <button className="btn1">LOGIN</button>
    </div>
  )
}

export default NavBar