import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './style.css'

export default function UserLogin() 
{
  const navigate = useNavigate()

  const [formdata,setFormdata] = useState({
    email:"",
    password:""
  })

  function handleChange(e)
  {
    const {name,value} = e.target
    setFormdata({...formdata,[name]:value})
  }

  const handleSubmit = async (e) => 
  {
    e.preventDefault()
    try
    {
      const response = await axios.post("http://localhost:1234/userapi/login",formdata)

      if(response.status === 200)
      {
        sessionStorage.setItem("userid", response.data.id)
        navigate("/user/home")
        sessionStorage.setItem("userid", response.data.id)
        window.location.reload()
      }
      else
      {
        alert("Login Failed")
      }
    }
    catch(err)
    {
      alert(err.response?.data || "Login Error")
    }
  }

  return (
    <div className="login-container">
        <h2 className="login-title">User Login</h2>
        <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
                <label>Email</label>
                <input type="email" name='email' onChange={handleChange} required/>
            </div>
            <div className="form-group">
                <label>Password</label>
                <input type="password" name='password' onChange={handleChange} required/>
            </div>
            <button type="submit" className="login-btn">Login</button>
        </form>
    </div>
  )
}