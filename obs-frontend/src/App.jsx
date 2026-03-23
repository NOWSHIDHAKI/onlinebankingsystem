// // import { useEffect, useState } from 'react'
// // import reactLogo from './assets/react.svg'
// // import viteLogo from './assets/vite.svg'
// // import heroImg from './assets/hero.png'
// // import './App.css'
// import { BrowserRouter as Router} from "react-router-dom"
// import NavBar from "./pages/NavBar"
// import { useEffect, useState } from "react"
// import AdminNavBar from "./admin/AdminNavBar"

// function App() {
//   const [isAdmin, setIsAdmin] = useState(false)
//   const [isUser, setIsUser] = useState(false)

//   useEffect (()=>{
//     const isAdmin = localStorage.getItem('isAdmin') === 'true'
//     const isUser = localStorage.getItem('isUser') === 'true'
//     setIsAdmin(isAdmin)
//     setIsUser(isUser)
//   }, []);

//   return (
//     <div>
//       <h1 style={{ textAlign: 'center' }}>Online Banking System</h1>
//       <Router>
//         {
//           isAdmin ?<AdminNavBar/>:<NavBar/>
//         }
//      </Router>
//     </div>
//   )
// }

// export default App
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { useEffect, useState } from "react"

// USER PAGES
import Home from "./pages/Home"
import UserLogin from "./pages/UserLogin"
import Signup from "./user/Signup"
import UserHome from "./user/UserHome"
import CheckBalance from "./user/CheckBalance"
import Deposite from "./user/Deposite"
import TranscationHistory from "./user/TranscationHistory"
import UpdateProfile from "./user/UpdateProfile"
import UserLogout from "./user/UserLogout"

// ADMIN PAGES
import AdminLogin from "./pages/AdminLogin"
import AdminHome from "./admin/AdminHome"
import AddUser from "./admin/AddUser"
import ViewAllUsers from "./admin/ViewAllUsers"
import BlockUser from "./admin/BlockUser"
import UnBlockUser from "./admin/UnBlockUser"
import ViewAllTransactions from "./admin/ViewAllTransactions"
import AdminLogout from "./admin/AdminLogout"

function App() {

  const [isAdmin, setIsAdmin] = useState(false)
  const [isUser, setIsUser] = useState(false)

  useEffect(() => {
    setIsAdmin(sessionStorage.getItem("isAdmin"))
    setIsUser(sessionStorage.getItem("isUser"))
  }, [])

  return (
    <BrowserRouter>

      <Routes>

        {/* HOME */}
        <Route path="/" element={<Home />} />

        {/* LOGIN */}
        <Route path="/userlogin" element={<UserLogin />} />
        <Route path="/admin" element={<AdminLogin />} />

        {/* USER */}
        <Route path="/signup" element={<Signup />} />
        <Route path="/user/home" element={<UserHome />} />
        <Route path="/user/balance" element={<CheckBalance />} />
        <Route path="/user/deposit" element={<Deposite />} />
        <Route path="/user/transactions" element={<TranscationHistory />} />
        <Route path="/user/update" element={<UpdateProfile />} />
        <Route path="/user/logout" element={<UserLogout />} />

        {/* ADMIN */}
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/home" element={<AdminHome />} />
        <Route path="/admin/adduser" element={<AddUser />} />
        <Route path="/admin/users" element={<ViewAllUsers />} />
        <Route path="/admin/block" element={<BlockUser />} />
        <Route path="/admin/transactions" element={<ViewAllTransactions />} />
        <Route path="/admin/logout" element={<AdminLogout />} />

      </Routes>

    </BrowserRouter>
  )
}

export default App