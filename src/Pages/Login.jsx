import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import LoadingScreen from "../Components/LoadingScreen";

const Login = () => {
  let redirect = useNavigate();
  const [login, setLogin] = useState({
    username: "",
    userpass: "",
  });

  // console.log(login);


    const [loading,setLoading] =useState(false)
  

  let url = "https://api.skillsvarz.com/api/login";
  let handelLogin = async () => {

    setLoading(true)
    let newLogin = {
      email: login.username,
      password: login.userpass,
    };
    let resp = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newLogin),
    });

    let res = await resp.json();
    // console.log(res);
    

    if (resp.status === 200 || resp.status === 201) {
      // console.log(res);
      localStorage.setItem("user_id", JSON.stringify(res.user._id));
      localStorage.setItem("user_token", JSON.stringify(res.token));
      toast.success(res.message);
      setTimeout(() => {
        redirect("/user");
      }, 1000);
    } else {
      toast.error("Login Faild");
    }

    setLoading(false)
  };
  return (
    <>
    {loading?<LoadingScreen/>:<div className="min-h-screen flex items-center justify-center bg-gray-900">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-lg w-[90%] max-w-md">
        <h1 className="text-2xl font-bold text-white text-center mb-6">
          Login
        </h1>

        {/* Username */}
        <label htmlFor="username" className="text-gray-300 text-sm">
          Username
        </label>
        <input
          onChange={(event) => {
            setLogin({ ...login, username: event.target.value });
          }}
          type="text"
          id="username"
          placeholder="Enter Username..."
          className="w-full mt-1 mb-4 px-3 py-2 rounded-md bg-gray-700 text-white outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Password */}
        <label htmlFor="userpass" className="text-gray-300 text-sm">
          Password
        </label>
        <input
          onChange={(event) => {
            setLogin({ ...login, userpass: event.target.value });
          }}
          type="password"
          id="userpass"
          placeholder="Enter Password..."
          className="w-full mt-1 mb-6 px-3 py-2 rounded-md bg-gray-700 text-white outline-none focus:ring-2 focus:ring-blue-500"
        />

        <h1 onClick={()=>{
          redirect("/forget-password")
        }} className="text-gray-500 my-1 cursor-pointer" >Forget Password ?</h1>

        {/* Button */}
        <button
          onClick={handelLogin}
          className="w-full bg-blue-600 hover:bg-blue-700 transition-all text-white py-2 rounded-md font-semibold"
        >
          Login
        </button>

        {/* Signup Link */}
        <p className="text-gray-400 text-center mt-4 text-sm">
          Don't have an account?{" "}
          <Link to="/signup" className="text-blue-400 hover:underline">
            Sign Up
          </Link>
        </p>
      </div>
    </div>}
    </>
  );
};

export default Login;
