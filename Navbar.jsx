import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className="flex flex-row gap-10 justify-center mt-2">
      <NavLink to="/">
        Home
      </NavLink>

    <NavLink to = "/pastes">
        Pastes
    </NavLink>
    </div>
  )
}

export default Navbar
