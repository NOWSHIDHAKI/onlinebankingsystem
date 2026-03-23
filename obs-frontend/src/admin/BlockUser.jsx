import React, { useState } from 'react'
import axios from 'axios'

export default function BlockUser() 
{
  const [accountnumber,setAccountnumber] = useState("")
  const [message,setMessage] = useState("")

  const handleBlock = async () => {
    try
    {
      const response = await axios.post(
        "http://localhost:1234/adminapi/blockuser",
        { accountnumber: accountnumber }
      )
      setMessage(response.data)
    }
    catch(err)
    {
      alert(err?.response?.data || err.message)
    }
  }

  const handleUnblock = async () => {
    try
    {
      const response = await axios.post(
        "http://localhost:1234/adminapi/unblockuser",
        { accountnumber: accountnumber }
      )
      setMessage(response.data)
    }
    catch(err)
    {
      alert(err?.response?.data || err.message)
    }
  }

  return (
    <div style={{textAlign:"center"}}>
      <h2>Block / Unblock User</h2>

      <input 
        type="text" 
        placeholder="Enter Account Number"
        value={accountnumber}
        onChange={(e)=>setAccountnumber(e.target.value)}
      />
      <br/><br/>

      <button onClick={handleBlock}>Block</button>
      <button onClick={handleUnblock}>Unblock</button>

      <p>{message}</p>
    </div>
  )
}