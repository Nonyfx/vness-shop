import './globals.css'

export const metadata = {
  title: 'VNESS',
  description: 'VNESS Clothing Store',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
