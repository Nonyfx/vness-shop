import products from '../../../data/products.json'
import { notFound } from 'next/navigation'

export default function ProductPage({ params }) {
  const product = products.find(p => p.id === params.id)
  if (!product) notFound()

  return (
    <div style={{ padding: 24, maxWidth: 800, margin: '0 auto' }}>
      <a href="/">← Back</a>
      <h1 style={{ margin: '16px 0' }}>{product.name}</h1>
      <div style={{ display: 'flex', gap: 12, overflowX: 'auto' }}>
        {product.images.map((img, i) => (
          <img key={i} src={img} alt="" style={{ height: 360, borderRadius: 12 }} />
        ))}
      </div>
      <p style={{ margin: '16px 0', fontSize: 20, fontWeight: 600 }}>₦{product.price.toLocaleString()}</p>
      <p>{product.description}</p>
      <p style={{ marginTop: 8 }}>Sizes: {product.sizes.join(', ')}</p>
      <button style={{ marginTop: 16, padding: '12px 24px', background: '#111', color: 'white', border: 'none', borderRadius: 8 }}>
        Add to Cart
      </button>
    </div>
  )
}
