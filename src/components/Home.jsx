import React from "react";
import { Link } from "react-router";
const Home = () => {
  return (
    <div
      to="/"
      class="flex items-end justify-center h-[700px] w-[400px] bg-gray-40 border-2 border-gray-300 shadow-2xl"
    >
      <div class="w-full max-w-sm p-6 text-center">
        <h1 class="text-xl text-left font-semibold text-gray-800">
          Welcome to PopX
        </h1>
        <p class="mt-2 text-sm text-left text-gray-500">
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit,
        </p>
        <div class="mt-6 flex flex-col gap-3">
          <Link to="/register">
            <button class="w-full rounded-lg bg-purple-600 px-4 py-3 text-sm font-medium text-white shadow hover:bg-purple-700">
              Create Account
            </button>
          </Link>
          <Link to="/login">
            <button class="w-full rounded-lg bg-purple-200 px-4 py-3 text-sm font-medium text-purple-800 hover:bg-purple-300">
              Already Registered? Login
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
