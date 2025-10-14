import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../Config/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      // Firebase sign-in
      await signInWithEmailAndPassword(auth, email, password);

      // Optional: restrict access to a specific admin account
      if (email === "admin@gmail.com") {
        localStorage.setItem("isAdmin", "true");
        navigate("/dashboard");
      } else {
        alert("Access denied! Only admin can log in.");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Invalid email or password");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-blue-100">
      <div className="bg-white p-6 rounded shadow-md w-80">
        <h2 className="text-xl font-bold mb-4 text-center text-blue-900">
          Admin Login
        </h2>

        {/* Email Input */}
        <input
          type="email"
          placeholder="Enter admin email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-2 rounded mb-4"
        />

        {/* Password Input */}
        <input
          type="password"
          placeholder="Enter admin password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border p-2 rounded mb-4"
        />

        {/* Login Button */}
        <button
          onClick={handleLogin}
          className="w-full bg-blue-900 text-white py-2 rounded cursor-pointer hover:bg-blue-700 transition"
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default AdminLogin;
