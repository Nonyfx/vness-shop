import { NextResponse } from 'next/server'
import products from '../../../../data/products.json'
import settings from '../../../../data/settings.json'

export async function POST(req) {
  const { items, email, discountCode } = await req.json()

  let total = 0
  for (const item of items) {
    const p = products.find(x => x.id === item.id)
    if (!p) return NextResponse.json({ error: 'Invalid product' }, { status: 400 })
    total += p.price * item.qty
  }

  // simple discount example
  if (discountCode === 'VNESS10') total = Math.round(total * 0.9)

  if (total < settings.freeDeliveryFrom) total += settings.deliveryFee

  const amountInKobo = total * 100

  const res = await fetch('https://api.paystack.co/transaction/initialize', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      email,
      amount: amountInKobo,
      callback_url: `${process.env.NEXT_PUBLIC_SITE_URL || ''}/success`
    })
  })

  const data = await res.json()
  if (!data.status) return NextResponse.json({ error: data.message }, { status: 400 })

  return NextResponse.json({ authorization_url: data.data.authorization_url, reference: data.data.reference })
}
