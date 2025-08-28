import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { AuthProvider } from "@/contexts/AuthContext"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { ScrollToTop } from "@/components/ScrollToTop"
import "./globals.css"
import { Suspense } from "react"

export const metadata: Metadata = {
  title: "Katalog Buku - Perpustakaan Digital Indonesia",
  description: "Katalog buku digital terlengkap dengan koleksi buku Indonesia dan internasional",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <AuthProvider>
          <Suspense fallback={<div>Loading...</div>}>
            <div className="flex flex-col min-h-screen">
              {/* Only show navbar and footer for non-admin pages */}
              <ConditionalLayout>{children}</ConditionalLayout>
            </div>
          </Suspense>
          <ScrollToTop />
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  )
}

function ConditionalLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ConditionalNavbar />
      <main className="flex-1">{children}</main>
      <ConditionalFooter />
    </>
  )
}

function ConditionalNavbar() {
  if (typeof window !== "undefined" && window.location.pathname.startsWith("/admin")) {
    return null
  }
  return <Navbar />
}

function ConditionalFooter() {
  if (typeof window !== "undefined" && window.location.pathname.startsWith("/admin")) {
    return null
  }
  return <Footer />
}
