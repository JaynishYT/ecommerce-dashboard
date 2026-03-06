import { useState } from "react"
import Navbar from "../components/Navbar"

function Profile(){

  const storedUser = JSON.parse(localStorage.getItem("user"))

  const [name,setName] = useState(storedUser.name)
  const [email,setEmail] = useState(storedUser.email)

  const updateProfile = () => {

    const updatedUser = {
      name,
      email,
      password: storedUser.password
    }

    localStorage.setItem("user", JSON.stringify(updatedUser))

    alert("Profile Updated")

  }

  return(

    <>
    
    <Navbar/>

    <div className="p-6 max-w-md">

      <h1 className="text-2xl font-bold mb-4">
        Profile
      </h1>

      <input
      className="border p-2 w-full mb-3"
      value={name}
      onChange={(e)=>setName(e.target.value)}
      />

      <input
      className="border p-2 w-full mb-3"
      value={email}
      onChange={(e)=>setEmail(e.target.value)}
      />

      <button
      onClick={updateProfile}
      className="bg-blue-500 text-white p-2 rounded"
      >
      Update
      </button>

    </div>

    </>
  )
}

export default Profile