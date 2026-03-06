import { useEffect, useState } from "react"
import Navbar from "../components/Navbar"
import ProductCard from "../components/ProductCard"

function Products() {

  const [products, setProducts] = useState([])

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data))
  }, [])

  const addToCart = (product) => {

    let cart = JSON.parse(localStorage.getItem("cart")) || []

    const exists = cart.find(item => item.id === product.id)

    if (exists) {
      alert("Product already in cart")
      return
    }

    cart.push({ ...product, qty: 1 })

    localStorage.setItem("cart", JSON.stringify(cart))

    alert("Added to cart")
  }

  return (
    <>
      <Navbar />

      <div className="p-6">
        <h1 className="text-2xl font-bold mb-6">Products</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {products.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAdd={addToCart}
            />
          ))}

        </div>
      </div>
    </>
  )
}

export default Products