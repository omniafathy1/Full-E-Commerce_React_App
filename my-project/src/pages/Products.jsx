import { useEffect, useState } from "react"
import API from "../services/api"
import ProductCard from "../components/ProductCard"

function Products() {

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  async function getProducts() {

    try {

      const response = await API.get("/products")

      setProducts(response.data)

    } catch (error) {

      console.log(error)

    } finally {

      setLoading(false)

    }
  }

  useEffect(() => {
    getProducts()
  }, [])

  if (loading) {
    return <h1>Loading...</h1>
  }

  return (
    <div>

      <h1>Products Page</h1>
<div className="grid grid-cols-4 gap-5">
      {
        products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))
      }

    </div>
    </div>
  )
}

export default Products