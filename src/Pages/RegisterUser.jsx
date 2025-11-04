import React, { useState } from "react";
import Login from "../components/Login/Login";
import Register from "../components/Register/Register";

const RegisterUser = () => {
  const [activeTab, setActiveTab] = useState("login");
  return (
    <div>
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="w-full max-w-md bg-white shadow-2xl rounded-2xl p-8 space-y-6">
          <div className="flex justify-center space-x-4 mb-4">
            <button
              onClick={() => setActiveTab("login")}
              className={`font-semibold pb-1 ${
                activeTab === "login"
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-600 hover:text-blue-600"
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setActiveTab("register")}
              className={`font-semibold pb-1 ${
                activeTab === "register"
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-600 hover:text-blue-600"
              }`}
            >
              Register
            </button>
          </div>
          {activeTab === "login" ? <Login /> : <Register />}
        </div>
      </div>
    </div>
  );
};

export default RegisterUser;
