import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Bouncing Pumpkin',
  description: 'A pumpkin bouncing around like the DVD screensaver',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

