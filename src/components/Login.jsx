import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      alert("Please fill in both Email and Password");
      return;
    }
    navigate("/profile");
  };

  return (
    <div className="flex items-top justify-center h-[700px] w-[400px] bg-gray-50 border-2 border-gray-100">
      <div className="w-full max-w-sm p-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Sign in to your <br /> PopX account
        </h1>
        <p className="mt-2  text-lg text-gray-500">
          Lorem ipsum dolor sit amet,
          <br /> consectetur adipiscing elit,
        </p>

        <form className="mt-6 space-y-6" onSubmit={handleSubmit}>
          <div className="mb-6 relative">
            <label className="block absolute px-2  bottom-7 left-2  bg-slate-50 text-xs font-medium text-purple-600">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email address"
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm 
                        focus:border-purple-500 focus:ring-2 focus:ring-purple-500 
                        outline-none transition"
            />
          </div>

          <div className="mb-4 relative">
            <label className="block absolute  px-2  bottom-7 left-2  bg-slate-50 text-xs font-medium text-purple-600">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm 
                        focus:border-purple-500 focus:ring-2 focus:ring-purple-500 
                        outline-none transition"
            />
          </div>

          <button
            type="submit"
            className="w-full mt-9 rounded-md bg-gray-400 px-4 py-2 text-sm font-medium text-white hover:bg-gray-500"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
