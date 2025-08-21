import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "",
  });
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      form.fullName &&
      form.phone &&
      form.email &&
      form.password &&
      form.agency
    ) {
      navigate("/profile");
    } else {
      alert("Please fill all required fields.");
    }
  };

  return (
    <div className="flex relative flex-col items-center justify-start h-[700px] w-[400px] bg-gray-50">
      <div className="w-full max-w-sm p-6">
        <h1 className="text-xl font-bold text-gray-800">
          Create your <br /> PopX account
        </h1>
        <form className="mt-6 space-y-7">
          <div className="relative mb-2">
            <label className="block absolute  bottom-6 left-2 bg-slate-50 text-xs font-medium text-purple-700 mb-1">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              placeholder="Marry Doe"
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none"
            />
          </div>
          <div className="mt-6 relative ">
            <label className="block  absolute  bottom-6 left-2 bg-slate-50 text-xs font-medium text-purple-700 mb-1">
              Phone number <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Marry Doe"
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none"
            />
          </div>
          <div className="relative">
            <label className="block absolute  bottom-6 left-2 bg-slate-50 text-xs font-medium text-purple-700 mb-1">
              Email address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Marry Doe"
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none"
            />
          </div>
          <div className="relative">
            <label className="block absolute  bottom-6 left-2 bg-slate-50 text-xs font-medium text-purple-700 mb-1">
              Password <span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Marry Doe"
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none"
            />
          </div>
          <div className="relative">
            <label className="block absolute bottom-6 left-2 bg-slate-50 text-xs font-medium text-purple-700 mb-1">
              Company name
            </label>
            <input
              type="text"
              name="company"
              value={form.company}
              onChange={handleChange}
              placeholder="Marry Doe"
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Are you an Agency? <span className="text-red-500">*</span>
            </label>
            <div className="flex gap-6">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="agency"
                  value="yes"
                  checked={form.agency === "yes"}
                  onChange={handleChange}
                  className="text-purple-600"
                />
                Yes
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="agency"
                  value="no"
                  checked={form.agency === "no"}
                  onChange={handleChange}
                  className="text-purple-600"
                />
                No
              </label>
            </div>
          </div>
        </form>
      </div>
      <button
        onClick={handleSubmit}
        type="submit"
        className="w-80 absolute bottom-10 mt-6 rounded-md bg-purple-600 px-4 py-2 text-sm font-medium text-white shadow hover:bg-purple-700 text-center"
      >
        Create Account
      </button>
    </div>
  );
};

export default Register;
