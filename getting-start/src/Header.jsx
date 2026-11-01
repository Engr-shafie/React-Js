import React from 'react'
import Navbar from "./Navbar"

const Header = ({user}) => {
  return (
    <div>
      <h2>Header</h2>
      <Navbar user={user}/>
    </div>
  )
}

export default Header
