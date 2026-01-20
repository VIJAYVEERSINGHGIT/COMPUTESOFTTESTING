import React, { useState } from "react";
import {

  LayoutDashboard,
  UserRound,
  CalendarDays,
  Users,
  Settings,
  HandCoins,
  BellDot,
  HelpCircle,
  Search,
  Phone,
  Mail,
  File,
  RotateCcw,
  Printer,
  Edit,
  Fingerprint,
  Download
} from "lucide-react";

function Dashboard() {
  const [query, setQuery] = useState("");

  return (
    <div className="min-h-screen flex bg-blue-100">

      {/* Sidebar - Made it fixed and full height */}
      <aside className="w-64 bg-white shadow-lg p-6 flex flex-col fixed h-screen">
        <div className="flex items-center gap-3 mb-8">
          <img src="./Dps.PNG" alt="School logo" className="h-[65%] w-[65%]"/>
          <div>
            <h1 className="text-xl font-bold">Delhi Public International School </h1>
            <p className="text-sm text-gray-500">Management Portal</p>
          </div>
        </div>

        <nav className="flex flex-col gap-2 text-gray-700">
          <MenuItem icon={<LayoutDashboard size={20} />} text="Dashboard" />
          <MenuItem icon={<Users size={20} />} text="Teachers" />
          <MenuItem icon={<UserRound size={20} />} text="Students" />
          <MenuItem icon={<CalendarDays size={20} />} text="Attendance" />
          <MenuItem icon={<HandCoins size={20} />} text="Payroll" />

          <h4 className="mt-6 mb-2 text-xs font-bold text-gray-400 uppercase">
            System
          </h4>

          <MenuItem icon={<Settings size={20} />} text="Settings" />
        </nav>
      </aside>

      {/* Main Content - Added margin-left to account for fixed sidebar */}
      <div className="flex-1 ml-64">

        {/* Header - Made it full width and sticky */}
        <header className="w-full h-20 bg-gray-100 flex items-center justify-between px-6 shadow-sm sticky top-0 z-10">
          <h1 className="text-2xl font-bold">Teacher Management</h1>

          <div className="relative w-96">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search for teachers, ID, or department..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex items-center gap-4">
            <BellDot className="cursor-pointer hover:text-blue-600" />
            <HelpCircle className="cursor-pointer hover:text-blue-600" />
          </div>
        </header>

        {/* Breadcrumb */}
        <p className="px-6 py-3 text-sm font-semibold text-gray-500">
          Teachers / John Doe
        </p>

        {/* Content Container - Using flexbox instead of absolute positioning */}
        <div className="px-6 flex gap-6">
          
          {/* Left Column - Profile Card */}
          <div className="w-72 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-md overflow-hidden sticky top-24">
              <div className="h-24 bg-gradient-to-r from-blue-500 to-cyan-400 relative">
                <img
                  src="./Screenshot 2026-01-09 182340.png"
                  alt="Teacher"
                  className="w-20 h-20 rounded-full border-4 border-white absolute left-1/2 -bottom-10 -translate-x-1/2"
                />
              </div>

              <div className="pt-12 px-5 text-center">
                <h2 className="text-lg font-bold">John Doe</h2>
                <p className="text-blue-600 text-sm font-medium">
                  Senior Mathematics Teacher
                </p>

                <p className="text-xs text-gray-500 mt-1">
                  ID: SCH-2023-089
                </p>

                <div className="flex justify-center gap-2 mt-3">
                  <span className="bg-green-100 text-green-600 text-xs px-3 py-1 rounded-full">
                    Active
                  </span>
                  <span className="bg-blue-100 text-blue-600 text-xs px-3 py-1 rounded-full">
                    Full Time
                  </span>
                </div>

                <div className="flex justify-center gap-3 mt-4">
                  <button className="flex-1 py-2 bg-gray-100 rounded-lg hover:bg-gray-300 flex items-center justify-center gap-2">
                    <Phone size={16} /> Call
                  </button>
                  <button className="flex-1 py-2 bg-gray-100 rounded-lg hover:bg-gray-300 flex items-center justify-center gap-2">
                    <Mail size={16} /> Email
                  </button>
                </div>

                <div className="mt-5 text-left">
                  <h4 className="text-xs font-semibold text-gray-400 uppercase mb-2">
                    Quick Stats
                  </h4>

                  <div className="mb-3">
                    <div className="flex justify-between text-sm">
                      <span>Attendance (Month)</span>
                      <span className="font-semibold text-green-600">98%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full mt-1">
                      <div className="h-2 bg-green-500 rounded-full w-[98%]" />
                    </div>
                  </div>

                  <div className="flex justify-between text-sm pb-4">
                    <span>Classes / Week</span>
                    <span className="font-semibold">24</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Main Content */}
          <div className="flex-1">
            
            {/* Action Buttons */}
            <div className="flex justify-end gap-4 mb-4">
              <button className="bg-white px-4 py-2 rounded-xl shadow hover:bg-blue-50 flex items-center gap-2">
                <Printer size={18} /> Print Profile
              </button>

              <button className="bg-white px-4 py-2 rounded-xl shadow hover:bg-blue-50 flex items-center gap-2">
                <Edit size={18} /> Edit Profile
              </button>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-xl shadow p-4 flex gap-8 items-center mb-4">
              <button className="flex items-center gap-2 text-gray-800 hover:text-blue-600 ">
                <UserRound size={18} />
                Overview
              </button>

              <button className="flex items-center gap-2 text-gray-800 hover:text-blue-600">
                <File size={18} />
                Documents
              </button>

              <button className="flex items-center gap-2 text-gray-800 hover:text-blue-600">
                <RotateCcw size={18} />
                Activity Log
              </button>
            </div>

            {/* Status Cards - Using grid for proper alignment */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              
              {/* Payroll Eligibility */}
              <div className="bg-white px-5 py-4 rounded-xl shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="bg-green-100 p-3 rounded-lg text-green-600">
                    <HandCoins size={20} />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-gray-800">
                      Payroll Eligibility
                    </h3>
                    <p className="text-xs text-gray-500">
                      Included in next run
                    </p>
                  </div>
                </div>

                <div className="w-11 h-6 bg-green-500 rounded-full relative">
                  <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 right-0.5 shadow" />
                </div>
              </div>

              {/* Biometric Access */}
              <div className="bg-white px-5 py-4 rounded-xl shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="bg-green-100 p-3 rounded-lg text-green-600">
                    <Fingerprint size={20} />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-gray-800">
                      Biometric Access
                    </h3>
                    <p className="text-xs text-gray-500">
                      Registered & Active
                    </p>
                  </div>
                </div>

                <div className="w-11 h-6 bg-green-500 rounded-full relative">
                  <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 right-0.5 shadow" />
                </div>
              </div>
            </div>

            {/* Personal + Professional Info - Using grid instead of absolute positioning */}
            <div className="grid grid-cols-2 gap-4 mb-6">

              <InfoCard   
                title="Personal Information"
                data={[
                  ["Date of Birth", "15 Mar 1985"],
                  ["Gender", "Male"],
                  ["Phone", "+919555200335"],
                  ["Email", "john.doe@school.edu"],
                  ["Address", "123 Maple Street, Springfield, IL"]
                ]}
              />

              <InfoCard
                title="Professional Details"
                data={[
                  ["Joining Date", "12 Aug 2020"],
                  ["Department", "Mathematics"],
                  ["Qualification", "M.Sc. Mathematics"],
                  ["Experience", "8 Years"],
                  ["Contract Type", "Permanent"]
                ]}
              />
            </div>

            {/* Assigned Classes */}
            <div className="bg-white rounded-xl shadow p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold">Assigned Classes</h3>
                <button className="text-blue-600 text-sm hover:underline flex items-center gap-1">
                  <Download size={16} /> Export Schedule
                </button>
              </div>

              <table className="w-full text-sm">
                <thead className="text-gray-500">
                  <tr>
                    <th className="text-left py-2">Class/Sections</th>
                    <th className="text-left py-2">Subject</th>
                    <th className="text-left py-2">Days</th>
                    <th className="text-left py-2">Time</th>
                    <th className="text-left py-2">Students</th>
                  </tr>
                </thead>

                <tbody className="text-gray-800">
                  <tr className="border-t">
                    <td className="py-2">10-A</td>
                    <td>Mathematics</td>
                    <td>M,T</td>
                     <td>9.30 A.m -11.30 A.m</td>
                    <td>32</td>
                  </tr>

                  <tr className="border-t">
                    <td className="py-2">9-B</td>
                    <td>Algebra</td>
                    <td>W,Th</td>
                     <td>12.30 P.m - 2.30 Pm</td>
                    <td>45</td>
                  </tr>

                  <tr className="border-t">
                    <td className="py-2">11-C</td>
                    <td>Calculus</td>
                    <td>M,T,F</td>
                     <td>11.30 A.m - 12.30 P.m</td>
                    <td>41</td>
                  </tr>

                  <tr className="border-t">
                    <td className="py-2">8-A</td>
                    <td>Pre-Algebra</td>
                    <td>W,Sa</td>
                     <td>1.30 P.m - 3.30 P.m</td>
                    <td>23</td>
                  </tr>
                </tbody>
              </table>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

/* Reusable Components */

function MenuItem({ icon, text }) {
  return (
    <button className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition">
      {icon}
      <span className="font-medium">{text}</span>
    </button>
  );
}

function InfoCard({ title, data }) {
  return (
    <div className="bg-white rounded-xl shadow p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold">{title}</h3>
        <button className="text-blue-600 text-sm hover:underline">Edit</button>
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm">
        {data.map(([label, value], i) => (
          <div key={i} className={label === "Address" ? "col-span-2" : ""}>
            <p className="text-xs text-gray-400 uppercase">{label}</p>
            <p className="font-medium text-gray-800">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;