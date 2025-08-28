"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Users, MessageSquare, TrendingUp } from "lucide-react"
import { books } from "@/data/books"
import { authors } from "@/data/authors"
import { reviews } from "@/data/reviews"
import BookCard from "@/components/BookCard"
import AnimatedCounter from "@/components/AnimatedCounter"
import Link from "next/link"

export default function HomePage() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const popularBooks = books.slice(0, 4)
  const genres = [...new Set(books.map((book) => book.genre))]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section
        className={`relative bg-gradient-to-br from-primary/10 to-secondary/10 py-20 px-4 transition-all duration-1000 ${isVisible ? "animate-fade-in" : "opacity-0"}`}
      >
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            Katalog Buku Digital
            <span className="text-primary block">Indonesia</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
            Temukan koleksi buku terlengkap dari penulis Indonesia dan internasional. Jelajahi dunia literatur dengan
            mudah dan menyenangkan.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="animate-scale-in" asChild>
              <Link href="/books">
                <BookOpen className="mr-2 h-5 w-5" />
                Jelajahi Buku
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="animate-scale-in bg-transparent" asChild>
              <Link href="/authors">
                <Users className="mr-2 h-5 w-5" />
                Lihat Penulis
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-card/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center animate-slide-up">
              <div className="text-3xl font-bold text-primary mb-2">
                <AnimatedCounter end={books.length} />
              </div>
              <div className="text-muted-foreground">Total Buku</div>
            </div>
            <div className="text-center animate-slide-up">
              <div className="text-3xl font-bold text-primary mb-2">
                <AnimatedCounter end={authors.length} />
              </div>
              <div className="text-muted-foreground">Penulis</div>
            </div>
            <div className="text-center animate-slide-up">
              <div className="text-3xl font-bold text-primary mb-2">
                <AnimatedCounter end={reviews.length} />
              </div>
              <div className="text-muted-foreground">Ulasan</div>
            </div>
            <div className="text-center animate-slide-up">
              <div className="text-3xl font-bold text-primary mb-2">
                <AnimatedCounter end={genres.length} />
              </div>
              <div className="text-muted-foreground">Genre</div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Books Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Buku Populer</h2>
            <p className="text-muted-foreground">Koleksi buku terpopuler dan paling banyak dibaca</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularBooks.map((book, index) => (
              <BookCard key={book.id} book={book} index={index} variant="featured" />
            ))}
          </div>

          <div className="text-center mt-8">
            <Button variant="outline" size="lg" asChild>
              <Link href="/books">
                Lihat Semua Buku
                <TrendingUp className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Genres Section */}
      <section className="py-16 px-4 bg-card/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Kategori Buku</h2>
            <p className="text-muted-foreground">Jelajahi buku berdasarkan genre favorit Anda</p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {genres.map((genre, index) => (
              <Badge
                key={genre}
                variant="outline"
                className={`px-6 py-3 text-base hover:bg-primary hover:text-primary-foreground cursor-pointer transition-all duration-300 animate-scale-in`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {genre}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary to-secondary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Mulai Petualangan Literatur Anda</h2>
          <p className="text-xl mb-8 opacity-90">
            Bergabunglah dengan ribuan pembaca lainnya dan temukan buku-buku terbaik Indonesia
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/books">
                <BookOpen className="mr-2 h-5 w-5" />
                Mulai Membaca
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary bg-transparent"
              asChild
            >
              <Link href="/reviews">
                <MessageSquare className="mr-2 h-5 w-5" />
                Tulis Ulasan
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
