"use client";

import React, { useState } from "react";

export default function LoginForm() {
  const [role, setRole] = useState("student"); // "student" | "admin"
  const [formData, setFormData] = useState({
    identifier: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleRoleChange = (selectedRole) => {
    setRole(selectedRole);
    setFormData({ identifier: "", password: "" }); // Reset fields on role switch
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      role,
      ...formData,
    };
    console.log("Login Submitted:", payload);
    // Add your authentication / API call logic here
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">
            {role === "student" ? "Student Portal" : "Admin Portal"}
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Sign in to access your {role} dashboard
          </p>
        </div>

        {/* Role Switcher Tabs */}
        <div className="grid grid-cols-2 bg-gray-100 p-1 rounded-xl mb-6">
          <button
            type="button"
            onClick={() => handleRoleChange("student")}
            className={`py-2 text-sm font-semibold rounded-lg transition-all ${
              role === "student"
                ? "bg-white text-blue-600 shadow-sm"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            Student
          </button>
          <button
            type="button"
            onClick={() => handleRoleChange("admin")}
            className={`py-2 text-sm font-semibold rounded-lg transition-all ${
              role === "admin"
                ? "bg-white text-indigo-600 shadow-sm"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            Admin
          </button>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="identifier"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              {role === "student" ? "Student ID or Email" : "Admin Email"}
            </label>
            <input
              id="identifier"
              name="identifier"
              type={role === "student" ? "text" : "email"}
              required
              value={formData.identifier}
              onChange={handleChange}
              placeholder={
                role === "student"
                  ? "e.g., STU-2026-001 or student@edu.com"
                  : "admin@edu.com"
              }
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700"
              >
                Password
              </label>
              <a
                href="#"
                className="text-xs font-medium text-blue-600 hover:underline"
              >
                Forgot password?
              </a>
            </div>
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-3 flex items-center text-xs font-medium text-gray-500 hover:text-gray-700"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className={`w-full py-2.5 px-4 text-white font-semibold rounded-lg shadow-md transition-colors ${
              role === "student"
                ? "bg-blue-600 hover:bg-blue-700"
                : "bg-indigo-600 hover:bg-indigo-700"
            }`}
          >
            Login as {role === "student" ? "Student" : "Admin"}
          </button>
        </form>
      </div>
    </div>
  );
}