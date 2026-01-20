import React from "react";
import { Lock, Mail, ArrowLeft, Eye } from "lucide-react";

function TeacherLogin() {
  const submithandler = (e) => {
    e.preventDefault();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">

        {/* LEFT SIDE - Teacher Image */}
        <div className="hidden md:block">
          <img
            src="./teacherlogin.png"
            alt="Teacher"
            className="w-full h-full object-cover"
          />
        </div>

        {/* RIGHT SIDE - Login Content */}
        <div className="p-6 sm:p-10 flex flex-col justify-center">

          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <ArrowLeft className="cursor-pointer" />
            <img src="./Dps.PNG" alt="schoollogo" className="h-25 w-25" />
            <h1 className="text-2xl font-bold  ">
              Delhi Public International School
            </h1>
          </div>

          <h2 className="font-bold text-lg text-gray-800 ">
            Teacher Portal
          </h2>

          <h3 className="font-semibold text-sm text-gray-700">
            Welcome Back
          </h3>

          <p className="text-gray-500 text-sm mt-1">
            Manage your classes, attendance, and payroll efficiently.
          </p>

          {/* Form */}
          <form onSubmit={submithandler} className="mt-6 space-y-4">

            {/* Email */}
            <div>
              <label className="text-sm font-medium">Email or Mobile</label>
              <div className="flex items-center border rounded-lg px-3 mt-1 focus-within:ring-2 focus-within:ring-blue-500">
                <Mail size={18} className="text-gray-400" />
                <input
                  type="text"
                  placeholder="latest@gmail.com"
                  className="w-full p-2 outline-none text-sm"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-sm font-medium">Password</label>
              <div className="flex items-center border rounded-lg px-3 mt-1 focus-within:ring-2 focus-within:ring-blue-500">
                <Lock size={18} className="text-gray-400" />
                <input
                  type="password"
                  placeholder="Enter your password"
                  className="w-full p-2 outline-none text-sm"
                />
                <Eye size={18} className="text-gray-400 cursor-pointer" />
              </div>
            </div>

            {/* Forgot */}
            <div className="text-right">
              <a href="#" className="text-blue-600 text-sm font-medium">
                Forgot Password?
              </a>
            </div>

            {/* Login Button */}
            <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
              Sign In
            </button>

            {/* OR */}
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <hr className="flex-1" />
              OR
              <hr className="flex-1" />
            </div>

            {/* OTP */}
            <button className="w-full border py-3 rounded-lg font-medium hover:bg-gray-50">
              Login with OTP
            </button>

            {/* Support */}
            <p className="text-sm text-gray-500 mt-4">
              Need help logging in?{" "}
              <span className="text-blue-600 font-medium cursor-pointer">
                Contact Support
              </span>
            </p>

          </form>
        </div>
      </div>
    </div>
  );
}

export default TeacherLogin;
