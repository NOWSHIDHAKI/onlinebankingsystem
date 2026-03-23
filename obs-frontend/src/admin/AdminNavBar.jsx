import React from 'react'
import { Link, Route, Routes, useNavigate } from 'react-router-dom'
import AdminHome from './AdminHome'
import AddUser from './AddUser'
import ViewAllUsers from './ViewAllUsers'
import './admin.css'
import BlockUser from './BlockUser';
import ViewAllTransactions from './ViewAllTransactions';

export default function AdminNavBar() 
{
    const navigate = useNavigate()

      const adminLogout = () => {
            sessionStorage.removeItem("isAdmin")
            navigate("/adminlogin")
            window.location.reload()
      }

  return (
    <div>

        <nav className='navbar'>
            <Link to="/admin/home">Home</Link>
            <Link to="/admin/adduser">Add Student</Link>
            <Link to="/admin/viewallusers">View All Students</Link>
            <Link to="/admin/blockuser">Block User</Link>
            <Link to="/admin/viewalltransactions">View All Transactions</Link>

        <button onClick={adminLogout} className="logout-btn">Logout</button>

        </nav>

     <Routes>
    
      <Route path="admin/home" element={<AdminHome/>}  />
      <Route path="admin/adduser" element={<AddUser/>}/>
      <Route path="admin/viewallusers" element={<ViewAllUsers/>}/>
      <Route path="admin/blockuser" element={<BlockUser/>}/>
      <Route path="admin/viewalltransactions" element={<ViewAllTransactions/>}/>

     </Routes>


    </div>
  )
}