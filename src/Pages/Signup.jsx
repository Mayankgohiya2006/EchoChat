import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import LoadingScreen from "../Components/LoadingScreen";

const Signup = () => {
  let redirect = useNavigate();

  const [signup, setSignup] = useState({
    uname: "",
    uemail: "",
    uphone: "",
    pass: "",
    cpass: "",
  });

  //  console.log(signup);

  let handelChange = (event) => {
    setSignup({ ...signup, [event.target.name]: event.target.value });
  };

  const [loading, setLoading] = useState(false);

  let handelSignup = async () => {
    setLoading(true);
    let newData = {
      email: signup.uemail,
      name: signup.uname,
      password: signup.pass,
      phone: signup.uphone,
    };

    let url = await "https://api.skillsvarz.com/api/users";
    let resp = await fetch(url, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify(newData),
    });

    // console.log(resp);

    let result = await resp.json();
    // console.log(result);

    if (resp.status === 200 || resp.status === 201) {
      // localStorage.setItem("user_id", JSON.stringify(res.user._id));
      // localStorage.setItem("user_token", JSON.stringify(res.token));
      toast.success("Successfull Register");
    redirect("/login");

    } else {
      toast.error("Invalid Data");
    }

    
    setLoading(false);

    // console.log(newData);
  };
  return (
    <>
      {/* <LoadingScreen /> */}
      {loading ? (
        <LoadingScreen />
      ) : (
        <div className="min-h-screen flex items-center justify-center bg-gray-900">
          <div className="bg-gray-800 p-8 rounded-2xl shadow-lg w-[90%] max-w-md">
            <h1 className="text-2xl font-bold text-white text-center mb-6">
              Create Account
            </h1>

            {/* Name */}
            <label htmlFor="uname" className="text-gray-300 text-sm">
              Your Name
            </label>
            <input
              onChange={handelChange}
              type="text"
              name="uname"
              id="uname"
              placeholder="Enter Your Name"
              className="w-full mt-1 mb-4 px-3 py-2 rounded-md bg-gray-700 text-white outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* Email */}
            <label htmlFor="uemail" className="text-gray-300 text-sm">
              Your Email
            </label>
            <input
              onChange={handelChange}
              type="email"
              name="uemail"
              id="uemail"
              placeholder="Enter Your Email"
              className="w-full mt-1 mb-4 px-3 py-2 rounded-md bg-gray-700 text-white outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* Phone */}
            <label htmlFor="uphone" className="text-gray-300 text-sm">
              Your Phone No
            </label>
            <input
              onChange={handelChange}
              type="number"
              name="uphone"
              id="uphone"
              placeholder="Enter Your Phone No"
              className="w-full mt-1 mb-4 px-3 py-2 rounded-md bg-gray-700 text-white outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* Password */}
            <label htmlFor="upass" className="text-gray-300 text-sm">
              Password
            </label>
            <input
              onChange={handelChange}
              type="password"
              name="pass"
              id="pass"
              placeholder="Enter Your Password"
              className="w-full mt-1 mb-4 px-3 py-2 rounded-md bg-gray-700 text-white outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* Confirm Password */}
            <label htmlFor="ucpass" className="text-gray-300 text-sm">
              Confirm Password
            </label>
            <input
              onChange={handelChange}
              type="password"
              name="cpass"
              id="cpass"
              placeholder="Confirm Password"
              className="w-full mt-1 mb-6 px-3 py-2 rounded-md bg-gray-700 text-white outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* Button */}
            <button
              onClick={handelSignup}
              className="w-full bg-blue-600 hover:bg-blue-700 transition-all text-white py-2 rounded-md font-semibold"
            >
              Sign Up
            </button>

            {/* Login link */}
            <p className="text-gray-400 text-center mt-4 text-sm">
              Already have an account?{" "}
              <Link to="/login" className="text-blue-400 hover:underline">
                Login
              </Link>
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default Signup;
