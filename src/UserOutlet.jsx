import React, { useEffect, useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Components/Sidebar'

const UserOutlet = () => {

  let user_id = JSON.parse(localStorage.getItem("user_id"))

  // console.log(user_id);

  const [user ,setUser] = useState({})
  useEffect(()=>{
    let fetchUser= async ()=>{
           let resp = await fetch('https://api.skillsvarz.com/api/user/'+ user_id)
           let result =await resp.json()
          //  console.log(result);
           setUser(result)
    }
    fetchUser()
  },[user_id])
  // console.log(user);
  
  
  return (
    <div className='h-screen w-full flex'>
      <Sidebar data={user}/>
      <Outlet context={{user}}/>
    </div>
  )
}

export default UserOutlet
