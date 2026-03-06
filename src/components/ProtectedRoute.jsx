import { Navigate } from "react-router-dom"

function ProtectedRoute({ children }) {

  const loginTime = localStorage.getItem("loginTime")

  if(!loginTime){
    return <Navigate to="/" />
  }

  const now = Date.now()
  const diff = now - loginTime

  const fiveMinutes = 5 * 60 * 1000

  if(diff > fiveMinutes){
    localStorage.removeItem("loginTime")
    alert("Session expired")
    return <Navigate to="/" />
  }

  return children
}

export default ProtectedRoute