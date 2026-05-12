import React from 'react'
import { useOutletContext } from 'react-router-dom'
import mainscreen from "../assets/Mainscreen.png";
const UserDashboard = () => {
    const {user} = useOutletContext()
    // console.log(user);
    
  return (
    <div className='sm:h-full sm:w-full '>
        <img src={mainscreen} className='h-full w-full object-cover object-center' alt="" />
    </div>
  )
}

export default UserDashboard
