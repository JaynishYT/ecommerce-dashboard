import { useEffect, useState } from "react"
import Navbar from "../components/Navbar"

function Products(){

  const [products,setProducts] = useState([])
  const [loading,setLoading] = useState(true)

  useEffect(()=>{

    fetch("https://fakestoreapi.com/products")
    .then((res)=>res.json())
    .then((data)=>{
      setProducts(data)
      setLoading(false)
    })
    .catch(()=>{
      alert("Failed to load products")
      setLoading(false)
    })

  },[])

  const addToCart = (product)=>{

    let cart = JSON.parse(localStorage.getItem("cart")) || []

    const exists = cart.find((item)=> item.id === product.id)

    if(exists){
      alert("Product already in cart")
      return
    }

    cart.push({...product, qty:1})

    localStorage.setItem("cart", JSON.stringify(cart))

    alert("Added to cart")

  }

  if(loading){
    return(
      <>
      <Navbar/>
      <div className="p-6 text-center text-xl">
        Loading products...
      </div>
      </>
    )
  }

  return(

    <>
    
    <Navbar/>

    <div className="p-6">

      <h1 className="text-2xl font-bold mb-6">
        Products
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {products.map((product)=>(
          
          <div
          key={product.id}
          className="border rounded shadow p-4 hover:shadow-lg transition"
          >

            <img
            src={product.image}
            alt={product.title}
            className="h-40 mx-auto object-contain"
            />

            <h3 className="text-sm mt-3">
              {product.title}
            </h3>

            <p className="font-bold mt-2">
              ${product.price}
            </p>

            <button
            onClick={()=>addToCart(product)}
            className="bg-blue-500 text-white w-full p-2 mt-3 rounded"
            >
              Add to Cart
            </button>

          </div>

        ))}

      </div>

    </div>

    </>
  )
}

export default Products