import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [password, setpassword] = useState();
  const [error, seterror] = useState();
  const navigate = useNavigate();
  const correcPassword = "admin123#";
  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === correcPassword) {
      seterror("");
      navigate("/dashboard");
    } else seterror("Incorrect Password:Try again");
  };
  // const handleSignIn = (e) => {
  //   e.preventDefault();
  //   navigate("/dashboard");
  // };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-black">
      {/* Left Section */}
      <div className="hidden lg:flex items-center justify-center bg-gradient-to-br from-gray-900 to-black">
        <h1 className="text-white text-5xl font-extrabold tracking-tight leading-tight max-w-md">
          Welcome Back, <br /> Login to Continue
        </h1>
      </div>

      {/* Right Section */}
      <div className="flex items-center justify-center p-8">
        <div className="w-full max-w-md bg-white/10 backdrop-blur-lg rounded-3xl p-10 border border-gray-700 shadow-2xl">
          <h2 className="text-4xl font-bold text-center text-white mb-8 relative">
            Login
            <span className="absolute left-1/2 -bottom-2 transform -translate-x-1/2 w-12 h-1 bg-gray-400 rounded-full"></span>
          </h2>

          {/* Form */}
          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Username */}
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Username
              </label>
              <input
                id="name"
                type="text"
                placeholder="Enter your Username"
                className="w-full px-4 py-3 border border-gray-600 rounded-xl bg-black/40 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white focus:border-white transition duration-200"
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setpassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-600 rounded-xl bg-black/40 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white focus:border-white transition duration-200"
              />
              {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-white text-black py-3 rounded-xl font-semibold hover:bg-gray-200 active:scale-95 transition duration-200 shadow-xl"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
