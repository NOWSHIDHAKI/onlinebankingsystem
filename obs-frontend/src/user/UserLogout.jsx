import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function UserLogout() 
{
  const navigate = useNavigate()

  useEffect(()=>{
    sessionStorage.removeItem("isUser")
    navigate("/")
  },[])

  return null
}