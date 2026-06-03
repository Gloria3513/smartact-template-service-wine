import type { Metadata } from 'next'
import './globals.css'
import content from '../content.json'

export const metadata: Metadata = {
  title: (content as Record<string,string>).name || (content as Record<string,string>).businessName || (content as Record<string,string>).courseName || (content as Record<string,string>).orgName || (content as Record<string,string>).eventName || (content as Record<string,string>).companyName || (content as Record<string,string>).atelierName || '스마택트 템플릿',
  description: (content as Record<string,string>).tagline || '',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="antialiased">{children}</body>
    </html>
  )
}
