import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function ViewAllTransactions() 
{
  const [transactions,setTransactions] = useState([])

  useEffect(() => {
    axios.get("http://localhost:1234/adminapi/viewalltransactions")
      .then(res => {
        console.log("TRANS:", res.data)
        setTransactions(res.data)
      })
      .catch(err => {
        console.log(err)
        alert(err?.response?.data || err.message)
      })
  }, [])

  return (
    <div style={{textAlign:"center"}}>
      <h2>View All Transactions</h2>

      <table border="1" style={{margin:"auto"}}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Sender Acc</th>
            <th>Receiver Acc</th>
            <th>Type</th>
            <th>Amount</th>
          </tr>
        </thead>

        <tbody>
        {
          transactions.map((t,index)=>(
            <tr key={index}>
              <td>{t.id}</td>
              <td>{t.senderAccount || "null"}</td>
              <td>{t.receiverAccount || "null"}</td>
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