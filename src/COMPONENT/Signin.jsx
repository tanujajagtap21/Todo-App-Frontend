import {Link, useNavigate } from "react-router-dom";

import React, { useState } from 'react'
import { signin } from '../services/auth.service';


const Signin = () => {
  const [user, setUser] = useState({
    email: "",
    password: ""
  });
  const navigate = useNavigate();

  const submitForm = async (e) => {
    e.preventDefault();

    try {
      const result = await signin(user.email, user.password);

      if (result && result.authToken) {
      alert("User Logged In Successfully");

      setUser({
        email: "",
        password: "",
      });

      navigate("/todos");
    } else {
      alert(result?.message || "Login Failed");
    }  
    
    } catch (error) {
      alert("Login Failed");
    }
  }
  return (
    <div>

      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
          <h2 className="text-3xl font-bold text-center mb-6">
            Sign In
          </h2>

          <form onSubmit={submitForm} className="space-y-4">

            <label htmlFor="email" className="block text-lg font-medium">
              Enter Email:
            </label>
            <input
              type="email"
              placeholder="Email"
              className="w-full p-3 border rounded-lg" required
              value={user.email} onChange={(e) => setUser({ ...user, email: e.target.value })}
            />
            <label htmlFor="password" className="block text-lg font-medium">
              Enter Password:
            </label>
            <input
              type="password"
              placeholder="Password"
              className="w-full p-3 border rounded-lg" required
              value={user.password} onChange={(e) => setUser({ ...user, password: e.target.value })}
            />

            <button
              type="submit"
              className="w-full bg-black text-white py-3 rounded-lg"
            >
              Login
            </button>
            <p className="text-center mt-4">
              Don't have an account?{" "}
              <Link to="/signup" className="text-blue-600">
                Sign Up
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Signin