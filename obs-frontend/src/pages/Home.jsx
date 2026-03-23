import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Home() 
{
  const navigate = useNavigate()

  return (
    <div style={{textAlign:"center"}}>
      <h1>Welcome to Online Banking System</h1>

      <p>Please Signup or Login to continue</p>

      <button onClick={()=>navigate("/signup")}>Signup</button><br/><br/>

      <button onClick={()=>navigate("/userlogin")}>User Login</button><br/><br/>

      <button onClick={()=>navigate("/admin")}>Admin Login</button>
    </div>
  )
}