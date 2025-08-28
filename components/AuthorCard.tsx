"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { User, BookOpen, Calendar, Award, ExternalLink } from "lucide-react"

interface AuthorCardProps {
  author: {
    id: number
    name: string
    bio: string
    photo: string
    birthYear: number
    books: string[]
  }
  index?: number
  variant?: "default" | "compact" | "detailed"
}

export default function AuthorCard({ author, index = 0, variant = "default" }: AuthorCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  if (variant === "compact") {
    return (
      <Card
        className={`group hover:shadow-md transition-all duration-300 hover:-translate-y-1 animate-fade-in cursor-pointer`}
        style={{ animationDelay: `${index * 0.05}s` }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="flex p-4 space-x-4">
          <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
            <img
              src={author.photo || "/placeholder.svg"}
              alt={author.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-sm line-clamp-1 group-hover:text-primary transition-colors">
              {author.name}
            </h3>
            <p className="text-xs text-muted-foreground mt-1">Lahir {author.birthYear}</p>
            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{author.bio}</p>
          </div>
        </div>
      </Card>
    )
  }

  if (variant === "detailed") {
    return (
      <Card
        className={`group hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-fade-in cursor-pointer`}
        style={{ animationDelay: `${index * 0.1}s` }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <CardHeader className="text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative">
            <div className="mx-auto mb-4 w-32 h-32 rounded-full overflow-hidden ring-4 ring-primary/20 group-hover:ring-primary/40 transition-all duration-300">
              <img
                src={author.photo || "/placeholder.svg"}
                alt={author.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <CardTitle className="text-2xl group-hover:text-primary transition-colors duration-300">
              {author.name}
            </CardTitle>
            <div className="flex items-center justify-center text-muted-foreground mt-2">
              <Calendar className="h-4 w-4 mr-2" />
              <span className="text-sm">Lahir {author.birthYear}</span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-muted-foreground text-sm leading-relaxed">{author.bio}</p>

          <div>
            <h4 className="font-semibold mb-3 flex items-center">
              <BookOpen className="h-4 w-4 mr-2 text-primary" />
              Karya Terkenal ({author.books.length})
            </h4>
            <div className="grid grid-cols-1 gap-2">
              {author.books.slice(0, 4).map((book, bookIndex) => (
                <div
                  key={book}
                  className={`flex items-center p-2 rounded-md bg-card hover:bg-primary/5 transition-all duration-300 animate-slide-up`}
                  style={{ animationDelay: `${index * 0.1 + bookIndex * 0.05}s` }}
                >
                  <Award className="h-3 w-3 text-primary mr-2 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">{book}</span>
                </div>
              ))}
              {author.books.length > 4 && (
                <Badge variant="secondary" className="text-xs w-fit">
                  +{author.books.length - 4} karya lainnya
                </Badge>
              )}
            </div>
          </div>

          <div className="flex gap-2">
            <Button className="flex-1" size="sm">
              <User className="mr-2 h-4 w-4" />
              Lihat Profil
            </Button>
            <Button variant="outline" size="sm" className="bg-transparent">
              <ExternalLink className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  // Default variant
  return (
    <Card
      className={`group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in cursor-pointer`}
      style={{ animationDelay: `${index * 0.1}s` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <CardHeader className="text-center">
        <div className="mx-auto mb-4 w-24 h-24 rounded-full overflow-hidden ring-2 ring-primary/20 group-hover:ring-primary/40 transition-all duration-300">
          <img
            src={author.photo || "/placeholder.svg"}
            alt={author.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <CardTitle className="text-xl group-hover:text-primary transition-colors">{author.name}</CardTitle>
        <div className="flex items-center justify-center text-muted-foreground">
          <Calendar className="h-4 w-4 mr-2" />
          <span className="text-sm">Lahir {author.birthYear}</span>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">{author.bio}</p>

        <div>
          <h4 className="font-semibold mb-2 flex items-center">
            <BookOpen className="h-4 w-4 mr-2" />
            Karya Terkenal
          </h4>
          <div className="flex flex-wrap gap-2">
            {author.books.slice(0, 3).map((book) => (
              <Badge key={book} variant="outline" className="text-xs">
                {book}
              </Badge>
            ))}
            {author.books.length > 3 && (
              <Badge variant="secondary" className="text-xs">
                +{author.books.length - 3} lainnya
              </Badge>
            )}
          </div>
        </div>

        <Button
          variant="outline"
          className={`w-full bg-transparent transition-all duration-300 ${isHovered ? "bg-primary text-primary-foreground" : ""}`}
        >
          <User className="mr-2 h-4 w-4" />
          Lihat Profil Lengkap
        </Button>
      </CardContent>
    </Card>
  )
}
