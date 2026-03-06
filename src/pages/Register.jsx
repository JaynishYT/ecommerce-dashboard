import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"

function Register(){

 const navigate = useNavigate()

 const [name,setName] = useState("")
 const [email,setEmail] = useState("")
 const [password,setPassword] = useState("")

 const handleRegister = () => {

  if(!name || !email || !password){
    alert("Please fill all fields")
    return
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if(!emailPattern.test(email)){
    alert("Enter valid email format (example@gmail.com)")
    return
  }

  const user = {
   name,
   email,
   password
  }

  localStorage.setItem("user", JSON.stringify(user))

  alert("Registration Successful")

  navigate("/login")

 }

 return(

 <div className="flex justify-center items-center h-screen bg-gray-100">

 <div className="bg-white p-8 rounded shadow w-80">

 <h2 className="text-2xl mb-4 text-center">Register</h2>

 <input
 className="border p-2 w-full mb-3"
 placeholder="Name"
 onChange={(e)=>setName(e.target.value)}
 />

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
 onClick={handleRegister}
 className="bg-blue-500 text-white w-full p-2 rounded"
 >
 Register
 </button>

 <p className="text-center mt-4">
 Already have an account?
 <Link to="/login" className="text-blue-500 ml-1">
  Login
 </Link>
 </p>

 </div>

 </div>

 )

}

export default Register