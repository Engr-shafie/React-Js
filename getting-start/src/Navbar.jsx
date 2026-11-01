import React from 'react'
import UserProfile from './UserProfile'

const Navbar = ({user}) => {
  return (
    <div>
      <h2>Navbar</h2>
      <UserProfile user={user}/>
    </div>
  )
}

export default Navbar
