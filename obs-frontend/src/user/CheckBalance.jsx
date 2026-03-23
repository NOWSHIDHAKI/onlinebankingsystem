import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function CheckBalance() 
{
  const [balance,setBalance] = useState(0)
  const userId = sessionStorage.getItem("userid")
  useEffect(() => {
    axios.get(`http://localhost:1234/userapi/balance/${userId}`)
      .then(res => {
        setBalance(res.data)
      })
      .catch(err => {
        console.log(err)
        alert(err?.response?.data?.message || "Failed to fetch balance")
      })
  }, [])

  return (
    <div style={{textAlign:"center"}}>
      <h2>Your Balance</h2>
      <h3>₹ {balance}</h3>
    </div>
  )
}