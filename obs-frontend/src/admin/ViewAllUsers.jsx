import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function ViewAllUsers() 
{
  const [users,setUsers] = useState([])

 useEffect(() => {
  axios.get("http://localhost:1234/adminapi/viewallusers")
    .then(res => {
      console.log("DATA:", res.data)  
      setUsers(res.data)
    })
    .catch(err => {
      console.log(err)
    })
}, [])

  return (
    <div style={{textAlign:"center"}}>
      <h2>View All Users</h2>

      <table border="1" style={{margin:"auto"}}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Account No</th>
            <th>Balance</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {
            users.map((u,index)=>(
              <tr key={index}>
                <td>{u.id}</td>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.accountnumber || "N/A"}</td>  
                <td>{u.balance}</td>
                <td style={{color: u.status === "ACTIVE" ? "green" : "red"}}>{u.status === "ACTIVE" ? "Active" : "Blocked"}</td>
              </tr>
            ))
          }
        </tbody>
      </table>
    </div>
  )
}