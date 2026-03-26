import React from "react";
import { useNavigate } from "react-router-dom";

const RecentChatBox = (props) => {
    let redirect = useNavigate()
    // console.log(props.name);
  return (
    <div onClick={()=>{
      redirect("/user/chat")
    }} className="flex cursor-pointer items-center p-1 gap-4">
      <div className="h-10  rounded-full w-10">
        <img 
          src={`https://ui-avatars.com/api/?name=${props.name}&background=random`}
          alt=""
          className="rounded-full"
        />
      </div>

      <div>
        <h1 className=" text-white">{props.name}</h1>
        <p className="text-xs text-gray-400">Last Message preview...</p>
      </div>

      <h1 className="text-gray-400 ml-13 text-sm">2m</h1>
    </div>
  );
};

export default RecentChatBox;
