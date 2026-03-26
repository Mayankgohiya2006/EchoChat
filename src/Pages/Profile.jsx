import React, { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { toast } from "react-toastify";

const Profile = () => {
  const { user } = useOutletContext();

  const [userData, setUserData] = useState({});

  useEffect(() => {
    setUserData(user);
  }, [user]);

  let handelChange = (eve) => {
    setUserData({ ...userData, [eve.target.name]: eve.target.value });
    // console.log(eve.target.value);
  };

  const [isEdit, setIsEdit] = useState(true);

  let handelEdit = async () => {
    if (isEdit) {
      setIsEdit(false);
    } else {
      let url = "https://api.skillsvarz.com/api/user/" + user._id;
      let resp = await fetch(url, {
        method: "PUT",
        headers: {
          "Content-Type": "applicataion/json",
        },
        body: JSON.stringify(userData),
      });

      let res = await resp.json();

      if (resp.status === 200 || resp.status == 201) {
        toast.success("Your Data Updated Successfully");
        setIsEdit(true);
      } else toast.error("Try Again!");
    }
  };
  // console.log(userData);

  return (
    <div className="h-screen bg-[#0f172a]  flex items-center justify-center w-full">
      <div className="bg-[#0f172a] p-6 rounded-2xl w-full max-w-md border border-gray-700">
        <h2 className="text-white text-xl font-semibold mb-4">
          Profile Details
        </h2>

        <div className="space-y-4">
          <div>
            <label className="text-sm text-gray-400">Your Name</label>
            <input
              disabled={isEdit}
              onChange={handelChange}
              type="text"
              name="name"
              value={userData.name}
              className="w-full text-white mt-1 px-3 py-2 rounded-lg bg-[#1e293b] border border-gray-700 outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60"
            />
          </div>

          <div>
            <label className="text-sm text-gray-400">Your Email</label>
            <input
              disabled={isEdit}
              onChange={handelChange}
              type="text"
              name="email"
              value={userData.email}
              className="w-full text-white mt-1 px-3 py-2 rounded-lg bg-[#1e293b] border border-gray-700 outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60"
            />
          </div>

          <div>
            <label className="text-sm text-gray-400">Your Phone No</label>
            <input
              disabled={isEdit}
              onChange={handelChange}
              type="number"
              name="phone"
              value={userData.phone}
              className="w-full text-white mt-1 px-3 py-2 rounded-lg bg-[#1e293b] border border-gray-700 outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60"
            />
          </div>

          <div>
            <label className="text-sm text-gray-400">Username</label>
            <input
              disabled={isEdit}
              onChange={handelChange}
              type="text"
              name="username"
              value={userData.username}
              placeholder="Enter Username..."
              className="w-full text-white mt-1 px-3 py-2 rounded-lg bg-[#1e293b] border border-gray-700 outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60"
            />
          </div>

          <button
            onClick={handelEdit}
            className="w-full mt-2 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition-all duration-200"
          >
            {isEdit ? "Edit Profile" : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
