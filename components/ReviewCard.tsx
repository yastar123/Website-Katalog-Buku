"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, User, Calendar, ThumbsUp, MessageSquare, BookOpen } from "lucide-react"

interface ReviewCardProps {
  review: {
    id: number
    bookId: number
    bookTitle: string
    reviewer: string
    rating: number
    comment: string
    date: string
  }
  index?: number
  variant?: "default" | "compact" | "detailed"
}

export default function ReviewCard({ review, index = 0, variant = "default" }: ReviewCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isLiked, setIsLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(Math.floor(Math.random() * 20) + 1)

  const handleLikeClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsLiked(!isLiked)
    setLikeCount((prev) => (isLiked ? prev - 1 : prev + 1))
  }

  if (variant === "compact") {
    return (
      <Card
        className={`group hover:shadow-md transition-all duration-300 hover:-translate-y-1 animate-fade-in`}
        style={{ animationDelay: `${index * 0.05}s` }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <CardContent className="p-4">
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-3 w-3 ${i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                  />
                ))}
              </div>
              <Badge variant="secondary" className="ml-2 text-xs">
                {review.rating}/5
              </Badge>
            </div>
          </div>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-2">{review.comment}</p>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>{review.reviewer}</span>
            <span>{new Date(review.date).toLocaleDateString("id-ID")}</span>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (variant === "detailed") {
    return (
      <Card
        className={`group hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-fade-in`}
        style={{ animationDelay: `${index * 0.1}s` }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="text-xl mb-2">
                <Link href={`/books/${review.bookId}`} className="hover:text-primary transition-colors">
                  {review.bookTitle}
                </Link>
              </CardTitle>
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                <div className="flex items-center">
                  <User className="h-4 w-4 mr-1" />
                  {review.reviewer}
                </div>
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-1" />
                  {new Date(review.date).toLocaleDateString("id-ID")}
                </div>
              </div>
            </div>
            <div className="flex items-center">
              <div className="flex items-center mr-2">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                  />
                ))}
              </div>
              <Badge variant="secondary">{review.rating}/5</Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground leading-relaxed">{review.comment}</p>

          <div className="flex items-center justify-between pt-4 border-t">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLikeClick}
                className={`transition-all duration-300 ${isLiked ? "text-red-500" : "text-muted-foreground"}`}
              >
                <ThumbsUp className={`h-4 w-4 mr-1 ${isLiked ? "fill-current" : ""}`} />
                {likeCount}
              </Button>
              <Button variant="ghost" size="sm" className="text-muted-foreground">
                <MessageSquare className="h-4 w-4 mr-1" />
                Balas
              </Button>
            </div>
            <Button variant="outline" size="sm" asChild className="bg-transparent">
              <Link href={`/books/${review.bookId}`}>
                <BookOpen className="h-4 w-4 mr-1" />
                Lihat Buku
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  // Default variant
  return (
    <Card
      className={`hover:shadow-md transition-all duration-300 animate-fade-in`}
      style={{ animationDelay: `${index * 0.05}s` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <CardHeader>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex-1">
            <CardTitle className="text-xl mb-2">
              <Link href={`/books/${review.bookId}`} className="hover:text-primary transition-colors">
                {review.bookTitle}
              </Link>
            </CardTitle>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center">
                <User className="h-4 w-4 mr-1" />
                {review.reviewer}
              </div>
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-1" />
                {new Date(review.date).toLocaleDateString("id-ID")}
              </div>
            </div>
          </div>
          <div className="flex items-center">
            <div className="flex items-center mr-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                />
              ))}
            </div>
            <Badge variant="secondary">{review.rating}/5</Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-muted-foreground leading-relaxed">{review.comment}</p>

        <div
          className={`flex items-center gap-4 transition-all duration-300 ${isHovered ? "opacity-100" : "opacity-70"}`}
        >
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLikeClick}
            className={`transition-all duration-300 ${isLiked ? "text-red-500" : "text-muted-foreground"}`}
          >
            <ThumbsUp className={`h-4 w-4 mr-1 ${isLiked ? "fill-current" : ""}`} />
            {likeCount}
          </Button>
          <Button variant="ghost" size="sm" className="text-muted-foreground">
            <MessageSquare className="h-4 w-4 mr-1" />
            Balas
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
