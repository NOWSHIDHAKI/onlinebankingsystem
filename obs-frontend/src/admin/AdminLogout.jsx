import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function AdminLogout() 
{
  const navigate = useNavigate()

  useEffect(()=>{
    sessionStorage.removeItem("isAdmin")
    navigate("/")
  },[])

  return null
}