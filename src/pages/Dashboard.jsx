import Navbar from "../components/Navbar"

function Dashboard(){

  const user = JSON.parse(localStorage.getItem("user"))

  return(

    <>
    
    <Navbar/>

    <div className="p-6">

      <h1 className="text-3xl font-bold mb-6">
        Welcome {user?.name}
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-blue-100 p-6 rounded shadow">
          <h2 className="text-xl font-semibold">Products</h2>
          <p className="text-gray-600 mt-2">
            Browse all available products.
          </p>
        </div>

        <div className="bg-green-100 p-6 rounded shadow">
          <h2 className="text-xl font-semibold">Cart</h2>
          <p className="text-gray-600 mt-2">
            View items added to your cart.
          </p>
        </div>

        <div className="bg-purple-100 p-6 rounded shadow">
          <h2 className="text-xl font-semibold">Profile</h2>
          <p className="text-gray-600 mt-2">
            Manage your profile information.
          </p>
        </div>

      </div>

    </div>

    </>
  )
}

export default Dashboard