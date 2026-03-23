import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function TranscationHistory() 
{
  const [transactions,setTransactions] = useState([])
  const userId = sessionStorage.getItem("userid")

useEffect(() => {
  axios.get(`http://localhost:1234/userapi/transactions/${userId}`)
    .then(res => setTransactions(res.data))
    .catch(err => {
      console.log(err)
      alert(err?.response?.data || "Failed to load transactions")
    })
}, [])

  return (
    <div style={{textAlign:"center"}}>
      <h2>Transaction History</h2>

      <table border="1" style={{margin:"auto"}}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Type</th>
            <th>Amount</th>
          </tr>
        </thead>

        <tbody>
          {
            transactions.map((t,index)=>(
              <tr key={index}>
                <td>{t.id}</td>
                <td>{t.type}</td>
                <td>{t.amount}</td>
              </tr>
            ))
          }
        </tbody>
      </table>
    </div>
  )
}