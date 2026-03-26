import React from "react";

const LoadingCard = ({ message = "Loading, Please wait..." }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-[#020817]">
      <div className="bg-[#0f172a] border border-gray-800 rounded-2xl shadow-xl px-8 py-6 w-[300px] text-center">
        
        {/* Spinner */}
        <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
        
        {/* Message */}
        <p className="text-gray-300 mt-4">{message?message:"Loading, Please wait..."}</p>

      </div>
    </div>
  );
};

export default LoadingCard;