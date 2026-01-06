import { useState, useEffect } from 'react'
import { fetchProduct } from '../services/productService'

interface Product {
  id: number
  title: string
  price: number
  description: string
  image: string
}

const ProductCard = () => {
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [productId, setProductId] = useState(1)

  useEffect(() => {
    setLoading(true)
    fetchProduct(productId)
      .then((data) => {
        setProduct(data)
        setLoading(false)
      })
      .catch((error) => {
        console.error('Error:', error)
        setLoading(false)
      })
  }, [productId])

  if (loading) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        Loading product...
      </div>
    )
  }

  if (!product) {
    return <div>No product found</div>
  }

  return (
    <div
      style={{
        padding: '24px',
        maxWidth: '500px',
        margin: '0 auto',
        backgroundColor: '#ffffff',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      }}
    >
      <div style={{ marginBottom: '16px' }}>
        <label style={{ marginRight: '8px' }}>Product ID:</label>
        <input
          type="number"
          value={productId}
          onChange={(e) => setProductId(Number(e.target.value))}
          style={{
            padding: '4px 8px',
            border: '1px solid #ddd',
            borderRadius: '4px',
          }}
        />
      </div>
      <img
        src={product.image}
        alt={product.title}
        style={{
          width: '100%',
          height: '300px',
          objectFit: 'contain',
          marginBottom: '16px',
          backgroundColor: '#f5f5f5',
          borderRadius: '4px',
        }}
      />
      <h2 style={{ marginBottom: '8px', fontSize: '20px', color: '#333' }}>
        {product.title}
      </h2>
      <p
        style={{
          marginBottom: '12px',
          fontSize: '24px',
          fontWeight: 'bold',
          color: '#007bff',
        }}
      >
        ${product.price}
      </p>
      <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.6' }}>
        {product.description}
      </p>
    </div>
  )
}

export default ProductCard
