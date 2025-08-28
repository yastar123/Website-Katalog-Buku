"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Star, ArrowLeft, Calendar, User, BookOpen } from "lucide-react"
import { books } from "@/data/books"
import { reviews } from "@/data/reviews"
import Link from "next/link"

export default function BookDetailPage() {
  const params = useParams()
  const bookId = Number.parseInt(params.id as string)
  const [book, setBook] = useState(books.find((b) => b.id === bookId))
  const [bookReviews, setBookReviews] = useState(reviews.filter((r) => r.bookId === bookId))

  if (!book) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Buku tidak ditemukan</h1>
          <Button asChild>
            <Link href="/books">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Kembali ke Daftar Buku
            </Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Back Button */}
        <Button variant="ghost" asChild className="mb-6">
          <Link href="/books">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Kembali ke Daftar Buku
          </Link>
        </Button>

        {/* Book Details */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Book Cover */}
          <div className="lg:col-span-1">
            <Card className="animate-fade-in">
              <CardContent className="p-0">
                <div className="aspect-[3/4] overflow-hidden rounded-lg">
                  <img src={book.cover || "/placeholder.svg"} alt={book.title} className="w-full h-full object-cover" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Book Info */}
          <div className="lg:col-span-2 space-y-6 animate-slide-up">
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-4">{book.title}</h1>
              <div className="flex flex-wrap items-center gap-4 mb-4">
                <div className="flex items-center">
                  <User className="h-4 w-4 text-muted-foreground mr-2" />
                  <span className="text-lg text-muted-foreground">oleh {book.author}</span>
                </div>
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 text-muted-foreground mr-2" />
                  <span className="text-muted-foreground">{book.year}</span>
                </div>
              </div>
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span className="ml-2 text-xl font-semibold">{book.rating}</span>
                  <span className="ml-1 text-muted-foreground">/ 5.0</span>
                </div>
                <Badge variant="secondary" className="text-sm px-3 py-1">
                  {book.genre}
                </Badge>
              </div>
            </div>

            <Separator />

            <div>
              <h2 className="text-2xl font-semibold mb-4 flex items-center">
                <BookOpen className="mr-2 h-5 w-5" />
                Deskripsi
              </h2>
              <p className="text-muted-foreground leading-relaxed text-lg">{book.description}</p>
            </div>

            <div className="flex gap-4">
              <Button size="lg" className="flex-1">
                Baca Sekarang
              </Button>
              <Button variant="outline" size="lg" className="flex-1 bg-transparent">
                Tambah ke Favorit
              </Button>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="animate-fade-in">
          <h2 className="text-3xl font-bold mb-6">Ulasan Pembaca ({bookReviews.length})</h2>
          {bookReviews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {bookReviews.map((review, index) => (
                <Card key={review.id} className={`animate-slide-up`} style={{ animationDelay: `${index * 0.1}s` }}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{review.reviewer}</CardTitle>
                      <div className="flex items-center">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="ml-1 font-semibold">{review.rating}</span>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{review.date}</p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{review.comment}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="text-center py-12">
                <p className="text-muted-foreground text-lg">Belum ada ulasan untuk buku ini</p>
                <p className="text-muted-foreground">Jadilah yang pertama memberikan ulasan!</p>
                <Button className="mt-4">Tulis Ulasan</Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
