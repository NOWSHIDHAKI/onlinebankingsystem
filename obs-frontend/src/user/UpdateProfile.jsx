import React, { useState } from 'react'
import axios from 'axios'

export default function UpdateProfile() 
{
  const [formdata,setFormdata] = useState({
    name:"",
    email:"",
    contact:""
  })

  const [message,setMessage] = useState("")
  const [error,setError] = useState("")

  const handleChange = (e) => {
    const {name,value} = e.target
    setFormdata({...formdata,[name]:value})
  }

  const handleSubmit = async (e) => {
  e.preventDefault()

  const userId = sessionStorage.getItem("userid")

  try
  {
    const response = await axios.put(
      `http://localhost:1234/userapi/update/${userId}`,
      formdata
    )

    setMessage("Updated: " + response.data.name)   // ✅ FIX
    setError("")
  }
  catch(err)
  {
    setError(err?.response?.data || "Update Failed")
    setMessage("")
  }
}

  return (
    <div style={{textAlign:"center"}}>
      <h2>Update Profile</h2>

      {message && <p style={{color:"green"}}>{message}</p>}
      {error && <p style={{color:"red"}}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <input type="text" name="name" value={formdata.name} onChange={handleChange} placeholder="Name" required/>
        <br/><br/>

        <input type="email" name="email" value={formdata.email} onChange={handleChange} placeholder="Email" required/>
        <br/><br/>

        <input type="number" name="contact" value={formdata.contact} onChange={handleChange} placeholder="Contact" required/>
        <br/><br/>

        <button type="submit">Update</button>
      </form>
    </div>
  )
}