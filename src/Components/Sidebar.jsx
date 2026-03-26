import React, { useState } from "react";
import RecentChatBox from "./RecentChatBox";
import { IoMdSettings } from "react-icons/io";
import { TbMessageCircleCheck } from "react-icons/tb";
import { FaRegUser } from "react-icons/fa";
import { FiLogOut } from "react-icons/fi";
import { IoSettings } from "react-icons/io5";
import { useNavigate } from "react-router-dom";

const Sidebar = ({ data }) => {

  let redirect = useNavigate()
  // console.log(data);

  const [isEnable, setIsEnable] = useState(true);
  let handelEnable = () => {
    setIsEnable(false)
  };

  return <>
  {
isEnable ? (
  <div className="h-full w-100 relative bg-[#0F172A] border-r border-gray-800">

    {/* Search */}
    <div className="h-15 px-2 flex items-center border-b border-gray-800">
      <input
        type="text"
        placeholder="Search Chats..."
        className="h-10 w-full px-4 rounded-lg text-gray-300 bg-[#1E2939] outline-none focus:ring-2 focus:ring-blue-600"
      />
    </div>

    {/* Recent Chats */}
    <div className="flex-1 overflow-y-auto p-3">
      <h2 className="text-gray-400 text-sm mb-3">Recent Chats</h2>

      <div className="flex flex-col gap-3">
        <RecentChatBox name="Mayank Gohiya" />
        <RecentChatBox name="Tarun Chandel" />
        <RecentChatBox name="Arpit Singh" />
      </div>
    </div>

    {/* Bottom Profile */}
    <div className="h-15 flex items-center px-3 gap-3 w-full border-t border-gray-800 absolute bottom-0 bg-[#111827]">
      <img
        src={`https://ui-avatars.com/api/?name=${data.name}&background=random`}
        className="w-10 h-10 rounded-full"
      />
      <h1 className="text-white">{data.name}</h1>

      <IoMdSettings
        onClick={handelEnable}
        className="ml-auto text-2xl cursor-pointer text-gray-300 hover:text-white"
      />
    </div>
  </div>
) : (
  <div className="w-100 h-screen bg-[#0F172A] text-white flex flex-col border-r border-gray-800">

    {/* Search */}
    <div className="p-2.5 px-2 border-b h-15 border-gray-800">
      <input
        type="search"
        placeholder="Search here..."
        className="w-full px-4 py-2 rounded-lg bg-[#1E2939] outline-none focus:ring-2 focus:ring-blue-600"
      />
    </div>

    {/* Settings Menu */}
    <div className="flex-1 overflow-y-auto p-3">
      <h2 className="text-gray-400 text-sm mb-4">Settings</h2>

      <button
        onClick={() => setIsEnable(true)}
        className="flex items-center text-2xl gap-3 w-full p-2 rounded-lg hover:bg-[#1E2939] transition"
      >
        <TbMessageCircleCheck /> <span>My Chats</span>
      </button>

      <button onClick={()=>{
        redirect("/user/change-password")
      }} className="flex items-center text-2xl gap-3 w-full p-2 rounded-lg hover:bg-[#1E2939] transition">
        <IoSettings /> <span>Setting</span>
      </button>

      <button
        onClick={() => redirect("/user/profile")}
        className="flex items-center  text-2xl gap-3 w-full p-2 rounded-lg hover:bg-[#1E2939] transition"
      >
        <FaRegUser /> <span>Profile</span>
      </button>

      <button
        onClick={() => redirect("/")}
        className="flex items-center text-2xl gap-3 w-full p-2 rounded-lg hover:bg-[#1E2939] transition"
      >
        <FiLogOut /> <span>LogOut</span>
      </button>
    </div>

    {/* User Profile Bottom */}
    <div className="h-15 bg-[#111827] flex items-center gap-3 px-3 border-t border-gray-800">
      <img
        src={`https://ui-avatars.com/api/?name=${data.name}&background=2563eb&color=fff`}
        className="w-10 h-10 rounded-full"
      />
      <h2 className="font-medium">{data.name}</h2>
    </div>
  </div>
)
}
  
  </>;
};

export default Sidebar;
