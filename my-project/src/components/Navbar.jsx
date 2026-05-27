import { Link } from "react-router-dom"

function Navbar() {
  return (
    <nav className="bg-black text-white px-8 py-4 flex justify-between items-center">
      
      <h1 className="text-2xl font-bold">
        Shop
      </h1>

      <ul className="flex gap-6 text-lg">
        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/products">Products</Link>
        </li>

        <li>
          <Link to="/cart">Cart</Link>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar