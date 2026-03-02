import { Inter } from 'next/font/google'
import './globals.css'

export const metadata = {
  title: 'Shaiz Ali Shaikh — Cloud & DevOps Learner',
  description: 'Self-taught cloud learner building real-world infrastructure projects across Azure and Google Cloud.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Syne:wght@400;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
