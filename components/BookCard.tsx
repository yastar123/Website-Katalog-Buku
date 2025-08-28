"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, Heart, BookOpen, Eye } from "lucide-react"

interface BookCardProps {
  book: {
    id: number
    title: string
    author: string
    year: number
    genre: string
    rating: number
    cover: string
    description: string
  }
  index?: number
  variant?: "default" | "compact" | "featured"
}

export default function BookCard({ book, index = 0, variant = "default" }: BookCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isFavorited, setIsFavorited] = useState(false)

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsFavorited(!isFavorited)
  }

  if (variant === "compact") {
    return (
      <Card
        className={`group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in cursor-pointer`}
        style={{ animationDelay: `${index * 0.05}s` }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <Link href={`/books/${book.id}`}>
          <div className="flex p-4 space-x-4">
            <div className="w-16 h-20 flex-shrink-0 overflow-hidden rounded-md">
              <img
                src={book.cover || "/placeholder.svg"}
                alt={book.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-sm line-clamp-2 group-hover:text-primary transition-colors">
                {book.title}
              </h3>
              <p className="text-xs text-muted-foreground mt-1">{book.author}</p>
              <div className="flex items-center mt-2">
                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                <span className="ml-1 text-xs font-medium">{book.rating}</span>
                <Badge variant="secondary" className="ml-2 text-xs px-2 py-0">
                  {book.genre}
                </Badge>
              </div>
            </div>
          </div>
        </Link>
      </Card>
    )
  }

  if (variant === "featured") {
    return (
      <Card
        className={`group hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-fade-in cursor-pointer overflow-hidden relative`}
        style={{ animationDelay: `${index * 0.1}s` }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <Link href={`/books/${book.id}`}>
          <div className="relative">
            <div className="aspect-[3/4] overflow-hidden">
              <img
                src={book.cover || "/placeholder.svg"}
                alt={book.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            {/* Floating Action Buttons */}
            <div
              className={`absolute top-4 right-4 space-y-2 transition-all duration-300 ${isHovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"}`}
            >
              <Button
                size="sm"
                variant="secondary"
                className="w-8 h-8 p-0 rounded-full bg-white/90 hover:bg-white"
                onClick={handleFavoriteClick}
              >
                <Heart className={`h-4 w-4 ${isFavorited ? "fill-red-500 text-red-500" : "text-gray-600"}`} />
              </Button>
              <Button size="sm" variant="secondary" className="w-8 h-8 p-0 rounded-full bg-white/90 hover:bg-white">
                <Eye className="h-4 w-4 text-gray-600" />
              </Button>
            </div>

            {/* Bottom Content Overlay */}
            <div
              className={`absolute bottom-0 left-0 right-0 p-4 text-white transition-all duration-300 ${isHovered ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
            >
              <div className="flex items-center mb-2">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="ml-1 text-sm font-medium">{book.rating}</span>
                <Badge variant="secondary" className="ml-2 text-xs">
                  {book.genre}
                </Badge>
              </div>
              <Button size="sm" className="w-full">
                <BookOpen className="mr-2 h-4 w-4" />
                Lihat Detail
              </Button>
            </div>
          </div>
        </Link>

        <CardContent className="p-4">
          <CardTitle className="text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {book.title}
          </CardTitle>
          <p className="text-sm text-muted-foreground mb-2">oleh {book.author}</p>
          <p className="text-xs text-muted-foreground line-clamp-2">{book.description}</p>
        </CardContent>
      </Card>
    )
  }

  // Default variant
  return (
    <Card
      className={`group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in cursor-pointer`}
      style={{ animationDelay: `${index * 0.05}s` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={`/books/${book.id}`}>
        <CardHeader className="p-0 relative">
          <div className="aspect-[3/4] overflow-hidden rounded-t-lg relative">
            <img
              src={book.cover || "/placeholder.svg"}
              alt={book.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />

            {/* Favorite Button */}
            <Button
              size="sm"
              variant="secondary"
              className={`absolute top-2 right-2 w-8 h-8 p-0 rounded-full bg-white/90 hover:bg-white transition-all duration-300 ${isHovered ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}
              onClick={handleFavoriteClick}
            >
              <Heart className={`h-4 w-4 ${isFavorited ? "fill-red-500 text-red-500" : "text-gray-600"}`} />
            </Button>

            {/* Rating Badge */}
            <div className="absolute bottom-2 left-2">
              <Badge className="bg-black/70 text-white border-none">
                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 mr-1" />
                {book.rating}
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-4">
          <CardTitle className="text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {book.title}
          </CardTitle>
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">oleh {book.author}</p>
            <p className="text-xs text-muted-foreground">{book.year}</p>
            <div className="flex items-center justify-between">
              <Badge variant="secondary" className="text-xs">
                {book.genre}
              </Badge>
              <div
                className={`transition-all duration-300 ${isHovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-2"}`}
              >
                <Button size="sm" variant="ghost" className="text-xs p-2">
                  <BookOpen className="h-3 w-3 mr-1" />
                  Baca
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Link>
    </Card>
  )
}
