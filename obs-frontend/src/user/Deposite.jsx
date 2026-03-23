import React, { useState } from 'react'
import axios from 'axios'

export default function Deposite() 
{
  const [amount,setAmount] = useState("")
  const [message,setMessage] = useState("")
  const [error,setError] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()

    const userId = parseInt(sessionStorage.getItem("userid"))

    console.log("USER ID:", userId)

    if(!userId){
      setError("User not logged in")
      return
    }

    try
    {
      const response = await axios.post(
        "http://localhost:1234/userapi/deposit",
        {
          userId: userId,
          amount: parseFloat(amount)
        }
      )

      setMessage(response.data)
      setError("")
      setAmount("")
    }
    catch(err){
      console.log(err)
      setError(err?.response?.data || "Deposit Failed")
      setMessage("")
    }
  }

  return (
    <div style={{textAlign:"center"}}>
      <h2>Deposit Money</h2>

      {message && <p style={{color:"green"}}>{message}</p>}
      {error && <p style={{color:"red"}}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <input 
          type="number" 
          value={amount} 
          onChange={(e)=>setAmount(e.target.value)} 
          required
        />
        <br/><br/>
        <button type="submit">Deposit</button>
      </form>
    </div>
  )
}