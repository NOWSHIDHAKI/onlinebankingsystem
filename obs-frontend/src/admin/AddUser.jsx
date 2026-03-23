import React, { useState } from 'react'
import axios from 'axios'

export default function AddUser() 
{
  const [formdata,setFormData] = useState({
    name:"",
    email:"",
    password:"",
    contact:""
  })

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
      const response = await axios.post("http://localhost:1234/adminapi/adduser",formdata)

      if(response.status === 201)
      {
        setMessage("User Added Successfully")
        setError("")
        setFormData({
          name:"",
          email:"",
          password:"",
          contact:""
        })
      }
    }
    catch(err)
    {
      setError(err?.response?.data || err.message)
      setMessage("")
    }
  }

  return (
    <div style={{textAlign:"center"}}>

      {message && <p style={{color:"green"}}>{message}</p>}
      {error && <p style={{color:"red"}}>{error}</p>}

      <h2>Add User</h2>

      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Name" value={formdata.name} onChange={handleChange} required/><br/><br/>
        <input type="email" name="email" placeholder="Email" value={formdata.email} onChange={handleChange} required/><br/><br/>
        <input type="number" name="contact" placeholder="Contact" value={formdata.contact} onChange={handleChange} required/><br/><br/>
        <input type="password" name="password" placeholder="Password" value={formdata.password} onChange={handleChange} required/><br/><br/>

        <button type="submit">Add User</button>
      </form>
    </div>
  )
}