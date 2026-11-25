import React from 'react'
import { NavLink } from 'react-router'

const Register = () => {
  return (
    <div>
        <h1>register</h1>

        <NavLink to="/register" className="btn btn-primary">
          GO TO register PAGE
        </NavLink>
    </div>
  )
}

export default Register