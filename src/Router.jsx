import React from 'react'
import { createBrowserRouter } from "react-router-dom";
import MainOutlet from "./MainOutlet";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import UserOutlet from "./UserOutlet";
import UserDashboard from "./Pages/UserDashboard";
import ChatScreen from "./Components/ChatScreen";
import Profile from "./Pages/Profile";
import ChangePass from "./Pages/ChangePass";
import ForgetPass from "./Pages/ForgetPass";


let route = createBrowserRouter([{
    path:"/",
    element:<MainOutlet/>,
    errorElement:<>Error Page</>,
    children:[
      {index:true ,element :<Login/>},
      {path:"/login" ,element :<Login/>},
      {path:"/signup" ,element :<Signup/>},
      {path:"/forget-password" ,element :<ForgetPass/>},
      
    ]
},
{
  path:"/user",
  element:<UserOutlet/>,
  children:[
    {index:true,element:<UserDashboard/>},
    {path:"profile",element:<Profile/>},
    {path:"chat",element:<ChatScreen/>},
    {path:"change-password",element:<ChangePass/>},
  ]
 }
])

export default route