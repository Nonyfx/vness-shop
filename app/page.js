import products from '../data/products.json'
import settings from '../data/settings.json'
import Link from 'next/link'

export default function Home() {
  return (
    <div>
      <div className="marquee">
        <span>{settings.notice}</span>
      </div>
      <header>
        <h1>VNESS</h1>
        <Link href="/cart">Cart</Link>
      </header>
      <main className="grid">
        {products.map(p => (
          <Link key={p.id} href={`/product/${p.id}`} className="card">
            <img src={p.images[0]} alt={p.name} />
            <div className="info">
              <h3>{p.name}</h3>
              <p className="price">₦{p.price.toLocaleString()}</p>
            </div>
          </Link>
        ))}
      </main>
    </div>
  )
}
