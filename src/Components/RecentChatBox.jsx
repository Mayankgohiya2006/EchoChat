import React from "react";
import { useNavigate } from "react-router-dom";

const RecentChatBox = ({name,email,id,newChat}) => {
    let redirect = useNavigate()
    // console.log(name);
    // console.log(id);
    
  return (
    <div onClick={()=>{
      redirect("/user/chat")
      newChat(id);
      
    }} className="flex cursor-pointer items-center p-1 gap-4">
      <div className="h-10  rounded-full w-10">
        <img 
          src={`https://ui-avatars.com/api/?name=${name}&background=random`}
          alt=""
          className="rounded-full"
        />
      </div>

      <div className=" w-45 overflow-hidden">
        <h1 className=" text-white text-nowrap">{name}</h1>
        <p className="text-xs text-gray-400 text-nowrap">{email}</p>
      </div>

      <h1 className="text-gray-400 text-sm">2m</h1>
    </div>
  );
};

export default RecentChatBox;
