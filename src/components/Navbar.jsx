import { Link, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"

function Navbar(){

 const navigate = useNavigate()

 const [timeLeft,setTimeLeft] = useState(300)
 const [darkMode,setDarkMode] = useState(false)

 const toggleTheme = () => {

  if(darkMode){
   document.documentElement.classList.remove("dark")
   setDarkMode(false)
  } else {
   document.documentElement.classList.add("dark")
   setDarkMode(true)
  }

 }

 useEffect(()=>{

  const loginTime = localStorage.getItem("loginTime")

  if(!loginTime) return

  const interval = setInterval(()=>{

   const now = Date.now()
   const diff = now - loginTime
   const remaining = 300000 - diff

   if(remaining <= 0){

    clearInterval(interval)

    alert("Session expired")

    localStorage.removeItem("loginTime")

    navigate("/login")

   } else {

    setTimeLeft(Math.floor(remaining/1000))

   }

  },1000)

  return ()=>clearInterval(interval)

 },[])

 const logout = ()=>{

  localStorage.removeItem("loginTime")

  navigate("/login")

 }

 return(

 <div className="bg-gray-800 dark:bg-gray-900 text-white p-4 flex justify-between items-center">

  <h1 className="text-xl font-bold">
   E-Commerce Dashboard
  </h1>

  <div className="flex items-center gap-4">

   <Link to="/dashboard">Dashboard</Link>
   <Link to="/products">Products</Link>
   <Link to="/cart">Cart</Link>
   <Link to="/profile">Profile</Link>

   <span className="bg-yellow-400 text-black px-3 py-1 rounded">

    {Math.floor(timeLeft/60)}:
    {String(timeLeft % 60).padStart(2,"0")}

   </span>

   

   <button
   onClick={logout}
   className="bg-red-500 px-3 py-1 rounded"
   >
   Logout
   </button>

  </div>

 </div>

 )

}

export default Navbar