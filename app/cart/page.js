'use client'
import { useState } from 'react'

export default function CartPage() {
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [loading, setLoading] = useState(false)

  // demo cart
  const items = [{ id: 'hoodie-black', qty: 1 }]

  async function checkout() {
    setLoading(true)
    const res = await fetch('/api/paystack/initialize', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items, email, discountCode: code })
    })
    const data = await res.json()
    setLoading(false)
    if (data.authorization_url) {
      window.location.href = data.authorization_url
    } else {
      alert(data.error || 'Could not start payment')
    }
  }

  return (
    <div style={{ padding: 24, maxWidth: 600, margin: '0 auto' }}>
      <h1>Cart</h1>
      <p style={{ margin: '16px 0' }}>Demo item: Classic Black Hoodie — ₦18,500</p>
      <input placeholder="Your email" value={email} onChange={e => setEmail(e.target.value)} style={{ width: '100%', padding: 12, marginBottom: 12 }} />
      <input placeholder="Discount code (try VNESS10)" value={code} onChange={e => setCode(e.target.value)} style={{ width: '100%', padding: 12, marginBottom: 12 }} />
      <button onClick={checkout} disabled={loading || !email} style={{ padding: '12px 24px', background: '#111', color: 'white', border: 'none', borderRadius: 8 }}>
        {loading ? 'Redirecting…' : 'Pay with Paystack'}
      </button>
      <p style={{ marginTop: 16, fontSize: 14, color: '#666' }}>
        Or choose Payment on Delivery at checkout (delivery fee ₦3,500).
      </p>
    </div>
  )
}
