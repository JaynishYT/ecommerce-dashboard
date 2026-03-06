import { useEffect, useState } from "react"
import Navbar from "../components/Navbar"

function Cart(){

 const [cart,setCart] = useState([])

 useEffect(()=>{

  const storedCart = JSON.parse(localStorage.getItem("cart")) || []

  setCart(storedCart)

 },[])

 const increaseQty = (id)=>{

  const updatedCart = cart.map((item)=>
   item.id === id ? {...item, qty:item.qty + 1} : item
  )

  setCart(updatedCart)

  localStorage.setItem("cart", JSON.stringify(updatedCart))

 }

 const decreaseQty = (id)=>{

  const updatedCart = cart.map((item)=>
   item.id === id && item.qty > 1
   ? {...item, qty:item.qty - 1}
   : item
  )

  setCart(updatedCart)

  localStorage.setItem("cart", JSON.stringify(updatedCart))

 }

 const removeItem = (id)=>{

  const updatedCart = cart.filter((item)=> item.id !== id)

  setCart(updatedCart)

  localStorage.setItem("cart", JSON.stringify(updatedCart))

 }

 const total = cart.reduce((sum,item)=> sum + item.price * item.qty ,0)

 return(

 <>
 
 <Navbar/>

 <div className="p-6">

 <h1 className="text-2xl font-bold mb-6">
 Cart Items
 </h1>

 {cart.length === 0 && (
  <p>Your cart is empty</p>
 )}

 {cart.map((item)=>(
  
  <div
  key={item.id}
  className="flex justify-between items-center border p-3 mb-3 rounded"
  >

   <span className="w-1/3">{item.title}</span>

   <div className="flex items-center gap-2">

    <button
    onClick={()=>decreaseQty(item.id)}
    className="bg-gray-300 px-2 rounded"
    >
    -
    </button>

    <span>{item.qty}</span>

    <button
    onClick={()=>increaseQty(item.id)}
    className="bg-gray-300 px-2 rounded"
    >
    +
    </button>

   </div>

   <span className="font-semibold">
   ${(item.price * item.qty).toFixed(2)}
   </span>

   <button
   onClick={()=>removeItem(item.id)}
   className="bg-red-500 text-white px-3 py-1 rounded"
   >
   Remove
   </button>

  </div>

 ))}

 <h2 className="text-xl font-bold mt-6">
 Total: ${total.toFixed(2)}
 </h2>

 </div>

 </>
 )

}

export default Cart