import React from "react";
import { useNavigate } from "react-router-dom";

const RoleSelect: React.FC = () => {
  const navigate = useNavigate();

  const handleSelectRole = (role: "admin" | "intern") => {
    // Save role in localStorage or send to backend
    localStorage.setItem("userRole", role);

    if (role === "admin") {
      navigate("/admin");
    } else {
      navigate("/intern");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-500 to-indigo-600 text-white">
      <h1 className="text-3xl font-bold mb-8 animate-pulse">
        Select Your Role
      </h1>
      <div className="flex gap-6">
        <button
          onClick={() => handleSelectRole("admin")}
          className="px-6 py-3 bg-white text-indigo-600 rounded-xl shadow-lg hover:scale-105 transition"
        >
          Admin
        </button>
        <button
          onClick={() => handleSelectRole("intern")}
          className="px-6 py-3 bg-white text-purple-600 rounded-xl shadow-lg hover:scale-105 transition"
        >
          Intern
        </button>
      </div>
    </div>
  );
};

export default RoleSelect;
