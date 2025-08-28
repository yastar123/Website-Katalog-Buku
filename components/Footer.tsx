import Link from "next/link"
import { BookOpen, Mail, Phone, MapPin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <BookOpen className="h-6 w-6 text-primary" />
              <span className="font-bold text-xl">Katalog Buku</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Perpustakaan digital terlengkap dengan koleksi buku Indonesia dan internasional. Temukan buku favorit Anda
              di sini.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Navigasi</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/books" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Daftar Buku
                </Link>
              </li>
              <li>
                <Link href="/authors" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Penulis
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Ulasan
                </Link>
              </li>
              <li>
                <Link href="/statistics" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Statistik
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold mb-4">Kategori</h3>
            <ul className="space-y-2">
              <li className="text-sm text-muted-foreground">Fiksi</li>
              <li className="text-sm text-muted-foreground">Sejarah</li>
              <li className="text-sm text-muted-foreground">Religi</li>
              <li className="text-sm text-muted-foreground">Romance</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-4">Kontak</h3>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>info@katalogbuku.id</span>
              </li>
              <li className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>+62 21 1234 5678</span>
              </li>
              <li className="flex items-center space-x-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>Jakarta, Indonesia</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © 2024 Katalog Buku. Semua hak cipta dilindungi undang-undang.
          </p>
        </div>
      </div>
    </footer>
  )
}
