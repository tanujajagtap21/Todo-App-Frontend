import { Link, useNavigate } from "react-router-dom";
import React, { useState } from 'react'
import { signup } from '../services/auth.service';


const Signup = () => {
  const [user, setUser] = useState({
    name: "",
    dob: "",
    contact: "",
    email: "",
    password: ""
  });
  const navigate = useNavigate();

  const submitForm = (e) => {
    e.preventDefault();
    signup(user.name, user.dob, user.contact, user.email, user.password);
    alert("User Registered Successfully");
    navigate("/signin"); // Go to Signin page
    setUser({
      name: "",
      dob: "",
      contact: "",
      email: "",
      password: ""
    })
  }
  return (
    <div>

      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
          <h2 className="text-3xl font-bold text-center mb-6">
            Create Account
          </h2>

          <form onSubmit={submitForm} className="space-y-4">

            <label htmlFor="fullName" className="block text-lg font-medium">
              Enter Full Name
            </label>
            <input
              type="text"
              placeholder="Full Name"
              className="w-full p-3 border rounded-lg" required
              value={user.name} onChange={(e) => setUser({ ...user, name: e.target.value })}
            />
            <label htmlFor="date" className="block text-lg font-medium">
              Enter Date of Birth
            </label>
            <input
              type="date"
              className="w-full p-3 border rounded-lg" required
              value={user.dob} onChange={(e) => setUser({ ...user, dob: e.target.value })}
            />

            <label htmlFor="contact" className="block text-lg font-medium">
              Enter Contact Number
            </label>
            <input
              type="text"
              placeholder="Contact Number"
              className="w-full p-3 border rounded-lg" minLength={10} maxLength={10} required
              value={user.contact} onChange={(e) => setUser({ ...user, contact: e.target.value })}
            />

            <label htmlFor="email" className="block text-lg font-medium">
              Enter Email
            </label>
            <input
              type="email"
              placeholder="Email"
              className="w-full p-3 border rounded-lg" required
              value={user.email} onChange={(e) => setUser({ ...user, email: e.target.value })}
            />
            <label htmlFor="password" className="block text-lg font-medium">
              Enter Password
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
              Sign Up
            </button>
            <p className="text-center mt-4">
              Already have an account?{" "}
              <Link to="/signin" className="text-blue-600">
                Sign In
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Signup