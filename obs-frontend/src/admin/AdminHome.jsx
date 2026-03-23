import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function AdminHome() 
{
  const navigate = useNavigate()

  return (
    <div style={{textAlign:"center"}}>
      <h2>Welcome Admin</h2>

      <button onClick={()=>navigate("/admin/adduser")}>Add User</button><br/><br/>

      <button onClick={()=>navigate("/admin/users")}>View All Users</button><br/><br/>

      <button onClick={()=>navigate("/admin/block")}>Block / Unblock User</button><br/><br/>

      <button onClick={()=>navigate("/admin/transactions")}>All Transactions</button><br/><br/>

      <button onClick={()=>navigate("/admin/logout")}>Logout</button>
    </div>
  )
}