
import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const nav = useNavigate();

  const [userData, setUserData] = useState({
    usernameOrEmail: "",
    password: "",
  });

  const [error, setError] = useState("");

  // Handle input changes
  const inputChangeHandler = (e) => {
    setUserData({
      ...userData,
      [e.target.name]: e.target.value,
    });

    // Remove error when user starts typing
    setError("");
  };

  // Handle login
  const loginHandler = async (e) => {
  e.preventDefault();

  const { usernameOrEmail, password } = userData;

  if (!usernameOrEmail.trim()) {
    setError("Please enter your username or email.");
    return;
  }

  if (!password.trim()) {
    setError("Please enter your password.");
    return;
  }

  try {
    // Check whether user entered email or username
    const isEmail = usernameOrEmail.includes("@");

    const loginData = {
      username: isEmail ? "" : usernameOrEmail.trim(),
      email: isEmail ? usernameOrEmail.trim() : "",
      password: password,
    };

    console.log("Sending:", loginData);

    const res = await axios.post(
      `${import.meta.env.VITE_BACKEND_URL}/user/login`,
      loginData,
      {
        withCredentials: true,
      }
    );

    console.log("Login successful:", res.data);

    // Login successful
    nav("/");

  } catch (error) {
    console.error("Login failed:", error);

    setError(
      error.response?.data?.error ||
      "Invalid username/email or password."
    );
  }
};

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4">

      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-purple-600/20 blur-3xl" />

        <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />

        <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/10 blur-3xl" />
      </div>

      {/* Login Card */}
      <div className="relative w-full max-w-md">
        <div className="rounded-3xl border border-white/10 bg-white/[0.07] p-8 shadow-2xl shadow-black/40 backdrop-blur-2xl sm:p-10">

          {/* Logo */}
          <div className="mb-7 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-purple-500 to-blue-500 shadow-xl shadow-purple-500/25">
              <svg
                className="h-8 w-8 text-white"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </div>
          </div>

          {/* Heading */}
          <div className="text-center">
            <h1 className="text-3xl font-bold tracking-tight text-white">
              Welcome back
            </h1>

            <p className="mt-2 text-sm text-slate-400">
              Sign in to continue to your account
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={loginHandler} className="mt-8 space-y-5">

            {/* Username / Email */}
            <div>
              <label
                htmlFor="usernameOrEmail"
                className="mb-2 block text-sm font-medium text-slate-200"
              >
                Username or Email
              </label>

              <div className="relative">

                {/* Icon */}
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                  <svg
                    className="h-5 w-5 text-slate-500"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-3.2 6.9"
                    />
                  </svg>
                </div>

                <input
                  name="usernameOrEmail"
                  id="usernameOrEmail"
                  type="text"
                  value={userData.usernameOrEmail}
                  onChange={inputChangeHandler}
                  placeholder="Enter username or email"
                  autoComplete="username"
                  className="w-full rounded-xl border border-white/10 bg-white/5 py-3.5 pl-12 pr-4 text-white placeholder-slate-500 outline-none transition-all duration-200 focus:border-purple-500 focus:bg-white/8 focus:ring-4 focus:ring-purple-500/10"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-slate-200"
              >
                Password
              </label>

              <div className="relative">

                {/* Lock Icon */}
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                  <svg
                    className="h-5 w-5 text-slate-500"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                </div>

                <input
                  name="password"
                  id="password"
                  value={userData.password}
                  onChange={inputChangeHandler}
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="w-full rounded-xl border border-white/10 bg-white/5 py-3.5 pl-12 pr-12 text-white placeholder-slate-500 outline-none transition-all duration-200 focus:border-purple-500 focus:bg-white/8 focus:ring-4 focus:ring-purple-500/10"
                />

                {/* Show / Hide Password */}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-4 text-slate-500 transition hover:text-slate-300"
                >
                  {showPassword ? (
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 3l18 18M10.6 10.6a2 2 0 102.8 2.8M9.9 4.2A9.8 9.8 0 0112 4c5 0 8.5 4 9.5 8a10.5 10.5 0 01-3.1 5M6.2 6.2C3.9 7.8 2.8 10.3 2.5 12c1 4 4.5 8 9.5 8 1.4 0 2.7-.3 3.8-.8"
                      />
                    </svg>
                  ) : (
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M2.5 12S6 4 12 4s9.5 8 9.5 8-3.5 8-9.5 8-9.5-8-9.5-8z"
                      />

                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                {error}
              </div>
            )}

            {/* Remember Me */}
            <div className="flex items-center gap-2">
              <input
                id="remember"
                type="checkbox"
                className="h-4 w-4 rounded border-white/20 bg-white/5 text-purple-600 focus:ring-purple-500 focus:ring-offset-0"
              />

              <label
                htmlFor="remember"
                className="cursor-pointer text-sm text-slate-400"
              >
                Remember me
              </label>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="group relative w-full overflow-hidden rounded-xl bg-linear-to-r from-purple-600 to-blue-600 py-3.5 font-semibold text-white shadow-lg shadow-purple-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-purple-600/30 active:translate-y-0"
            >
              <span className="relative z-10">
                Sign In
              </span>

              <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </button>
          </form>

          {/* Register */}
          <p className="mt-7 text-center text-sm text-slate-400">
            Don't have an account?{" "}

            <span
              onClick={() => nav("/signup")}
              className="cursor-pointer font-semibold text-purple-400 transition hover:text-purple-300"
            >
              Create account
            </span>
          </p>
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-slate-600">
          © 2026 Your Company. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Login;

