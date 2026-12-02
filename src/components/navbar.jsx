import React from 'react'
import ThemeSwap from './ThemeSwap'
import { Menu } from 'lucide-react'
import { NavLink } from 'react-router'

const navbar = () => {
  return(
    <div className="navbar bg-base-100 shadow-sm">
  <div className="flex-1">
    <a className="btn btn-ghost text-xl">daisyUI</a>
  </div>
  <div className="flex-none">
    <button className="btn btn-square btn-ghost">
      <Menu />
    </button>
    <li>
        <NavLink to="/">Homepage</NavLink>
    </li>
    <li>
        <NavLink to="/about">About</NavLink>
    </li>
    <li>
        <NavLink to="/register">Register</NavLink>
    </li>
    <li>
      <NavLink to="/login">Login</NavLink>
    </li>
    <ThemeSwap/>
  </div>
</div>
  )
}

export default navbar