import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Monu Poonia | Developer Portfolio',
  description:
    'Developer portfolio for Monu Poonia, focused on AI products, full-stack engineering, automation, and GTM systems.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
