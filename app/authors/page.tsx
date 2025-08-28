"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { authors } from "@/data/authors"
import AuthorCard from "@/components/AuthorCard"

export default function AuthorsPage() {
  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl font-bold text-foreground mb-4">Penulis Terbaik Indonesia</h1>
          <p className="text-muted-foreground text-lg">
            Kenali para penulis hebat yang telah menghasilkan karya-karya luar biasa
          </p>
        </div>

        {/* Authors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {authors.map((author, index) => (
            <AuthorCard key={author.id} author={author} index={index} variant="detailed" />
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16 animate-slide-up">
          <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 border-none">
            <CardContent className="py-12">
              <h2 className="text-2xl font-bold mb-4">Ingin Menjadi Penulis?</h2>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Bergabunglah dengan komunitas penulis Indonesia dan bagikan karya terbaik Anda kepada ribuan pembaca
              </p>
              <Button size="lg">Daftar Sebagai Penulis</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
