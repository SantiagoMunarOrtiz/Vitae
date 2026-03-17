import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Layout } from '@/components'
import { StateContext } from '@/context/StateContext'
import { Toaster } from 'react-hot-toast'
import { BsWhatsapp } from 'react-icons/bs'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'VIDECOL',
  description: 'Ecommerce Store',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <StateContext>
          <Layout>
            <Toaster />
            {children}
          </Layout>
        </StateContext>
        
        <a
          href="https://wa.me/573155894782"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            zIndex: 999999999,
            backgroundColor: '#25D366',
            color: 'white',
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(0,0,0,0.25)',
            cursor: 'pointer',
            transition: 'transform 0.3s ease',
            textDecoration: 'none'
          }}
          className="hover:scale-110"
          aria-label="Chat on WhatsApp"
        >
          <BsWhatsapp size={32} />
        </a>
      </body>
    </html>
  )
}
