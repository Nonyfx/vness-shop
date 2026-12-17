# VNESS Clothing Store

Free Next.js clothing shop with Paystack, ready for Vercel.

## Features
- Product catalog with multiple images
- Sliding notice board
- Cart + Paystack checkout (secure server-side)
- Discount codes (example: VNESS10)
- Payment on delivery option
- Delivery fee rules
- Simple admin page

## Setup & Deploy (free)

1. Download or copy this folder.
2. Push it to a GitHub repository.
3. Go to [vercel.com](https://vercel.com) → New Project → Import the repo.
4. Add these Environment Variables in Vercel:
   - `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY` = your Paystack public key
   - `PAYSTACK_SECRET_KEY` = your Paystack secret key
   - `NEXT_PUBLIC_SITE_URL` = your Vercel URL (e.g. https://vness-shop.vercel.app)
5. Deploy.

After deploy, the site is live for free.  
Use your Paystack **test** keys first. Switch to live keys only when ready.

## Local test
```bash
npm install
cp .env.example .env.local
# edit .env.local with your keys
npm run dev
```

## Notes
- Images currently point to placeholder paths. Add real images in `public/images/` and update products.json.
- Cart is demo-style. Can be expanded with localStorage.
- No monthly fees. Paystack only charges a small percentage when a customer pays.
