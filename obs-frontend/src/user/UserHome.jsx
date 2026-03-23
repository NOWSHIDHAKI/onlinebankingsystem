import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function UserHome() 
{
  const navigate = useNavigate()

  return (
    <div style={{textAlign:"center"}}>
      <h2>Welcome User</h2>

      <button onClick={()=>navigate("/user/balance")}>Check Balance</button><br/><br/>

      <button onClick={()=>navigate("/user/deposit")}>Deposit</button><br/><br/>

      <button onClick={()=>navigate("/user/transactions")}>Transaction History</button><br/><br/>

      <button onClick={()=>navigate("/user/update")}>Update Profile</button><br/><br/>

      <button onClick={()=>navigate("/user/logout")}>Logout</button>
    </div>
  )
}