import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import './style.css'

import AdminLogin from "./AdminLogin";
import UserLogin from './UserLogin';
import Signup from "../user/Signup";

export default function NavBar() {
  return (
    <div>

      <nav className="navbar">
      <Link to="/">Home</Link>
      <Link to="/signup">Signup</Link>
      <Link to="/userlogin">User Login</Link>
      <Link to="/admin">Admin Login</Link>
    </nav>

      {/* <div className="content">
        <Routes>
          <Route path="/" element={<h2>Home Page</h2>} />
          <Route path="/about" element={<h2>About Page</h2>} />

          <Route path="/adminlogin" element={<AdminLogin />} />
          <Route path="/userlogin" element={<UserLogin />} />
          <Route path="/signup" element={<Signup />} />

          <Route path="*" element={<h3>Page Not Found</h3>} />
        </Routes>
      </div> */}

    </div>
  );
}