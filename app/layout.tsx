import type { Metadata } from "next"

import "./globals.css"
import NavBar from "./components/layout/NavBar"
import Footer from "./components/layout/Footer"

export const metadata: Metadata = {
  title: "Inkboard",
  description: "A simple blog platform built while learning full stack",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <NavBar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  )
}