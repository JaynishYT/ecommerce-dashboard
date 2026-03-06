import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"

function Login(){

 const navigate = useNavigate()

 const [email,setEmail] = useState("")
 const [password,setPassword] = useState("")

 const handleLogin = () => {

  const storedUser = JSON.parse(localStorage.getItem("user"))

  if(!storedUser){
   alert("No user registered")
   return
  }

  if(
   storedUser.email.trim() === email.trim() &&
   storedUser.password.trim() === password.trim()
  ){

   localStorage.setItem("loginTime", Date.now())

   navigate("/dashboard")

  }
  else{

   alert("Invalid credentials")

  }

 }

 return(

 <div className="flex justify-center items-center h-screen bg-gray-100">

 <div className="bg-white p-8 rounded shadow w-80">

 <h2 className="text-2xl mb-4 text-center">Login</h2>

 <input
 type="email"
 className="border p-2 w-full mb-3"
 placeholder="Email"
 onChange={(e)=>setEmail(e.target.value)}
 />

 <input
 type="password"
 className="border p-2 w-full mb-3"
 placeholder="Password"
 onChange={(e)=>setPassword(e.target.value)}
 />

 <button
 onClick={handleLogin}
 className="bg-green-500 text-white w-full p-2 rounded"
 >
 Login
 </button>

 <p className="text-center mt-4">
 New user?
 <Link to="/" className="text-blue-500 ml-1">
  Register
 </Link>
 </p>

 </div>

 </div>

 )

}

export default Login