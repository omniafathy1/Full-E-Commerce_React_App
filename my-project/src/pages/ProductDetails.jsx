import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import API from "../services/api"

function ProductDetails() {

  const { id } = useParams()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  async function getSingleProduct() {

    try {

      const response = await API.get(`/products/${id}`)

      setProduct(response.data)

    } catch (error) {

      console.log(error)

    } finally {

      setLoading(false)

    }
  }

  useEffect(() => {
    getSingleProduct()
  }, [])

  if (loading) {
    return <h1>Loading...</h1>
  }

  return (

    <div className="container mx-auto p-10">

      <div className="grid grid-cols-2 gap-10">

        <img
          src={product.image}
          alt={product.title}
          className="h-96 w-full object-contain"
        />

        <div>

          <h1 className="text-3xl font-bold">
            {product.title}
          </h1>

          <p className="mt-5 text-gray-600">
            {product.description}
          </p>

          <p className="text-2xl text-green-600 mt-5">
            ${product.price}
          </p>

          <button className="bg-black text-white px-5 py-2 rounded mt-5">
            Add To Cart
          </button>

        </div>

      </div>

    </div>
  )
}

export default ProductDetails