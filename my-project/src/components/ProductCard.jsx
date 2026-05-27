 import { Link } from "react-router-dom"


function ProductCard({ product }) {

  return (
   <Link to={`/products/${product.id}`}>
    <div className="border p-4 rounded-lg shadow">

      <img
        src={product.image}
        alt={product.title}
        className="h-40 w-full object-contain"
      />

      <h3 className="font-bold mt-3">
        {product.title}
      </h3>

      <p className="text-green-600 mt-2">
        ${product.price}
      </p>

    </div>
    </Link>
  )
}

export default ProductCard