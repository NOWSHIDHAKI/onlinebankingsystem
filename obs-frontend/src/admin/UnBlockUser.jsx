import React, { useState } from 'react'
import axios from 'axios'

export default function UnBlockUser() 
{
  const [accountnumber,setAccountnumber] = useState("")
  const [message,setMessage] = useState("")
  const [error,setError] = useState("")

  const handleUnblock = async () => {
    try
    {
      const response = await axios.post(
        "http://localhost:1234/adminapi/unblockuser",
        { accountnumber: accountnumber }
      )
      
      setMessage(response.data)
      setError("")
      setAccountnumber("")
    }
    catch(err)
    {
      setError(err?.response?.data || err.message)
      setMessage("")
    }
  }

  return (
    <div style={{textAlign:"center"}}>

      <h2>Unblock User</h2>

      {message && <p style={{color:"green"}}>{message}</p>}
      {error && <p style={{color:"red"}}>{error}</p>}

      <input 
        type="text" 
        placeholder="Enter Account Number" 
        value={accountnumber} 
        onChange={(e)=>setAccountnumber(e.target.value)}
      />

      <br/><br/>

      <button onClick={handleUnblock}>Unblock User</button>

    </div>
  )
}