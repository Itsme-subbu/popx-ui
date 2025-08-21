import React from "react";
import man from "../assets/man.jpeg";
import camera from "../assets/camera.png";
const Profile = () => {
  return (
    <div className="flex border-2 border-gray-200 items-start justify-center h-[700px] w-[400px] bg-gray-50">
      <div className="w-full max-w-sm ">
        <h2 className="text-lg p-5  border-b-2 font-medium text-gray-500 mb-4 bg-white">
          Account Settings
        </h2>
        <div className="flex items-start p-6 gap-4 border-b ">
          <div className="relative">
            <img
              src={man}
              alt="User"
              className="h-16 w-16 rounded-full object-cover"
            />
            <span className="absolute bottom-0 right-0 h-6 w-6 rounded-full bg-purple-600 border-2 border-white flex items-center justify-center text-white text-[10px]">
              <img className="w-3 h-3  text-white" src={camera} />
            </span>
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-800">Marry Doe</h3>
            <p className="text-xs text-gray-500">Marry@Gmail.Com</p>
          </div>
        </div>
        <p className="mt-4 pl-3 text-sm text-gray-600">
          Lorem ipsum dolor sit amet, consectetur sadipscing elitr, sed diam
          nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat,
          sed diam.
        </p>
      </div>
    </div>
  );
};

export default Profile;
