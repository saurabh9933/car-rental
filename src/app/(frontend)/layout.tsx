import React from 'react'
import { Plus_Jakarta_Sans } from 'next/font/google'
import './styles.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
})

export const metadata = {
  description: 'India-focused car and bike rental platform with self-drive, chauffeur, UPI, and Google Maps discovery.',
  title: 'ChaloRide — Car & Bike Rentals',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="en" className={jakarta.className}>
      <body>
        <main>{children}</main>
      </body>
    </html>
  )
}
