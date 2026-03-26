import React, { useState } from "react";
import { redirect, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import LoadingScreen from "../Components/LoadingScreen";

const ForgetPass = () => {
  let redirect = useNavigate();
  const [resetPass, setResetPass] = useState({
    otp: "",
    email: "",
    password: "",
    cpassword: "",
  });

  // console.log(resetPass);

  const [isOtpSend, setOtpSend] = useState(false);
  const [loading, setLoading] = useState(false);

  let changePass = async () => {
    setLoading(true)
    let data = {
      otp: resetPass.otp,
      newPassword: resetPass.password,
    };

    let url = "https://api.skillsvarz.com/api/reset-password";
    let resp = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    let res = await resp.json();

    if (resp.status === 200 || resp.status === 201) {
      toast.success("Password Change Successfully");
      setTimeout(() => {
        redirect("/login");
      }, 100);
    } else {
      toast.error(res.error?.error ? res.error : "Faild to Change Password");
    }
    setLoading(false)
  };

  let handelInput = (eve) => {
    setResetPass({ ...resetPass, [eve.target.name]: eve.target.value });
  };

  let sendOTP = async () => {
    setLoading(true);
    let url = "https://api.skillsvarz.com/api/forgot-password";

    let resp = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email: resetPass.email }),
    });

    let res = await resp.json();

    if (resp.status === 200 || resp.status === 201) {
      toast.success("OTP Send To Registered Email");
      setOtpSend(true);
    } else {
      toast.error(res?.error ? res.error : "Try Again");
      setOtpSend(false);
    }
    setLoading(false);
  };
  return (
    <>
      {loading ? (
        <LoadingScreen message="Checking Credentials..."/>
      ) : (
        <div>
          {isOtpSend ? (
            //
            <div className="min-h-screen flex items-center justify-center bg-[#020617]">
              <div className="w-87.5 bg-[#111827] p-6 rounded-2xl border border-gray-800 shadow-lg">
                <h1 className="text-white text-2xl font-semibold text-center mb-5">
                  Reset Password
                </h1>

                <div className="flex flex-col gap-3">
                  <input
                    type="number"
                    name="otp"
                    onChange={handelInput}
                    placeholder="Enter OTP Here..."
                    className="px-3 py-2 rounded-lg bg-[#1E2939] text-white outline-none focus:ring-2 focus:ring-blue-600"
                  />

                  <input
                    type="password"
                    name="password"
                    onChange={handelInput}
                    placeholder="Enter New Password"
                    className="px-3 py-2 rounded-lg bg-[#1E2939] text-white outline-none focus:ring-2 focus:ring-blue-600"
                  />

                  <input
                    type="password"
                    name="cpassword"
                    onChange={handelInput}
                    placeholder="Enter Confirm Password"
                    className="px-3 py-2 rounded-lg bg-[#1E2939] text-white outline-none focus:ring-2 focus:ring-blue-600"
                  />

                  <button
                    onClick={changePass}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg w-full"
                  >
                    Change Password
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div>
              <div className="min-h-screen flex items-center justify-center bg-[#020617]">
                <div className="w-87.5 bg-[#111827] p-6 rounded-2xl border border-gray-800 shadow-lg">
                  <h1 className="text-white text-2xl font-semibold mb-5 text-center">
                    Forget Password
                  </h1>

                  <div className="flex flex-col gap-3">
                    <label className="text-gray-400 text-sm">Email</label>
                    <input
                      type="email"
                      name="email"
                      onChange={handelInput}
                      placeholder="Enter Your Email"
                      className="px-3 py-2 rounded-lg bg-[#1E2939] text-white outline-none focus:ring-2 focus:ring-blue-600"
                    />

                    <button
                      onClick={sendOTP}
                      className="mt-3 bg-blue-600 hover:bg-blue-700 transition-all duration-200 text-white py-2 rounded-lg"
                    >
                      Send OTP
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default ForgetPass;
