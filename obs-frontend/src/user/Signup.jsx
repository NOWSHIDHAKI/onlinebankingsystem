import { useNavigate } from 'react-router-dom'
import React, { useState } from 'react'
import axios from 'axios'

export default function Signup() 
{
  const [formdata,setFormData] = useState({
    name:"",
    email:"",
    password:"",
    contact:"",
    accountnumber:""
  })
  const navigate = useNavigate()
  const [message,setMessage] = useState("")
  const [error,setError] = useState("")

  const handleChange = (e) => {
    const {name,value} = e.target
    setFormData({...formdata,[name]:value})
  }

  const handleSubmit = async (e) => {
  e.preventDefault()
  try
  {
    const response = await axios.post("http://localhost:1234/userapi/register",formdata)

    if(response.status === 201 || response.status === 200)
    {
      setError("")
      setMessage("Registration Successful")

      // 👉 reset form
      setFormData({
        name:"",
        email:"",
        password:"",
        contact:"",
        accountnumber:""
      })

      // 👉 redirect after 1 sec
      setTimeout(()=>{
        navigate("/")
      },1000)
    }
  }
  catch(err)
  {
    setMessage("")
    setError(err?.response?.data?.message || "Registration Failed")
  }
}

  return (
    <div className="form-container">

      {message && <p style={{color:"green",textAlign:"center"}}>{message}</p>}
      {error && <p style={{color:"red",textAlign:"center"}}>{error}</p>}

      <h3 style={{textAlign:"center"}}><u>User Signup</u></h3>

      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input type="text" name="name" value={formdata.name} onChange={handleChange} required/>

        <label>Email</label>
        <input type="email" name="email" value={formdata.email} onChange={handleChange} required/>

        <label>Contact</label>
        <input type="number" name="contact" value={formdata.contact} onChange={handleChange} required/>

        <label>Account Number</label>
        <input type="text" name="accountnumber" value={formdata.accountnumber} onChange={handleChange} required/>

        <label>Password</label>
        <input type="password" name="password" value={formdata.password} onChange={handleChange} required/>

        <br/>
        <input type="submit" value="Register"/>
      </form>
    </div>
  )
}