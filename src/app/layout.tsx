import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'DesiDupe - Find Cheaper Alternatives on Indian E-commerce',
  description: 'DesiDupe searches Flipkart, Amazon.in, Meesho, Myntra & more to find you the best deals. A ChatGPT app for smart Indian shoppers.',
  keywords: ['product alternatives', 'cheap products', 'India shopping', 'Flipkart', 'Amazon India', 'Meesho', 'price comparison'],
  openGraph: {
    title: 'DesiDupe - Find Cheaper Alternatives on Indian E-commerce',
    description: 'Search across Flipkart, Amazon.in, Meesho, Myntra & more to find the best deals',
    type: 'website',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DesiDupe - Find Cheaper Alternatives',
    description: 'Your AI shopping assistant for Indian e-commerce',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
