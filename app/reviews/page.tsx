"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, MessageSquare } from "lucide-react"
import { reviews } from "@/data/reviews"
import ReviewCard from "@/components/ReviewCard"
import AnimatedCounter from "@/components/AnimatedCounter"
import { Card, CardContent } from "@/components/ui/card"

export default function ReviewsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [sortBy, setSortBy] = useState("date")

  const filteredAndSortedReviews = reviews
    .filter(
      (review) =>
        review.bookTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        review.reviewer.toLowerCase().includes(searchTerm.toLowerCase()),
    )
    .sort((a, b) => {
      switch (sortBy) {
        case "date":
          return new Date(b.date).getTime() - new Date(a.date).getTime()
        case "rating":
          return b.rating - a.rating
        case "book":
          return a.bookTitle.localeCompare(b.bookTitle)
        default:
          return 0
      }
    })

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold text-foreground mb-4">Ulasan Pembaca</h1>
          <p className="text-muted-foreground text-lg">
            Baca pendapat dan rekomendasi dari pembaca lain tentang buku-buku terbaik
          </p>
        </div>

        {/* Filters */}
        <div className="bg-card rounded-lg p-6 mb-8 animate-slide-up">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Cari buku atau reviewer..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger>
                <SelectValue placeholder="Urutkan" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="date">Terbaru</SelectItem>
                <SelectItem value="rating">Rating Tertinggi</SelectItem>
                <SelectItem value="book">Judul Buku A-Z</SelectItem>
              </SelectContent>
            </Select>
            <Button>
              <MessageSquare className="mr-2 h-4 w-4" />
              Tulis Ulasan
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="text-center animate-fade-in">
            <CardContent className="py-6">
              <div className="text-3xl font-bold text-primary mb-2">
                <AnimatedCounter end={reviews.length} />
              </div>
              <div className="text-muted-foreground">Total Ulasan</div>
            </CardContent>
          </Card>
          <Card className="text-center animate-fade-in">
            <CardContent className="py-6">
              <div className="text-3xl font-bold text-primary mb-2">
                <AnimatedCounter
                  end={Number((reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1))}
                  suffix=".0"
                />
              </div>
              <div className="text-muted-foreground">Rating Rata-rata</div>
            </CardContent>
          </Card>
          <Card className="text-center animate-fade-in">
            <CardContent className="py-6">
              <div className="text-3xl font-bold text-primary mb-2">
                <AnimatedCounter end={new Set(reviews.map((r) => r.reviewer)).size} />
              </div>
              <div className="text-muted-foreground">Reviewer Aktif</div>
            </CardContent>
          </Card>
        </div>

        {/* Reviews List */}
        <div className="space-y-6">
          {filteredAndSortedReviews.map((review, index) => (
            <ReviewCard key={review.id} review={review} index={index} variant="detailed" />
          ))}
        </div>

        {filteredAndSortedReviews.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">Tidak ada ulasan yang ditemukan</p>
            <p className="text-muted-foreground">Coba ubah kata kunci pencarian Anda</p>
          </div>
        )}
      </div>
    </div>
  )
}
