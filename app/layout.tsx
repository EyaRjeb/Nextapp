import './globals.css'
import { ReactNode } from 'react'
import Navbar from './components/Navbar'

export const metadata = {
  title: 'Mon Portfolio',
  description: 'Portfolio personnel en Next.js',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <Navbar />
        <main style={{ padding: '2rem' }}>{children}</main>
      </body>
    </html>
  )
}
