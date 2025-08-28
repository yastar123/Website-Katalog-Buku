"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  AreaChart,
  Area,
} from "recharts"
import { TrendingUp, BookOpen, Star, Users, Calendar, Award, Eye, MessageSquare } from "lucide-react"
import { books } from "@/data/books"
import { authors } from "@/data/authors"
import { reviews } from "@/data/reviews"
import { AnimatedCounter } from "@/components/AnimatedCounter"

const monthlyTrend = [
  { month: "Jan", books: 10, reviews: 20 },
  { month: "Feb", books: 15, reviews: 25 },
  { month: "Mar", books: 20, reviews: 30 },
  { month: "Apr", books: 25, reviews: 35 },
  { month: "May", books: 30, reviews: 40 },
  { month: "Jun", books: 35, reviews: 45 },
  { month: "Jul", books: 40, reviews: 50 },
  { month: "Aug", books: 45, reviews: 55 },
  { month: "Sep", books: 50, reviews: 60 },
  { month: "Oct", books: 55, reviews: 65 },
  { month: "Nov", books: 60, reviews: 70 },
  { month: "Dec", books: 65, reviews: 75 },
]

export default function StatisticsPage() {
  // Prepare data for charts
  const genreData = books.reduce(
    (acc, book) => {
      acc[book.genre] = (acc[book.genre] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  const genreChartData = Object.entries(genreData).map(([genre, count]) => ({
    genre,
    count,
  }))

  const ratingData = books.reduce(
    (acc, book) => {
      const rating = Math.floor(book.rating)
      acc[rating] = (acc[rating] || 0) + 1
      return acc
    },
    {} as Record<number, number>,
  )

  const ratingChartData = Object.entries(ratingData).map(([rating, count]) => ({
    rating: `${rating} Bintang`,
    count,
  }))

  const yearData = books.reduce(
    (acc, book) => {
      const decade = Math.floor(book.year / 10) * 10
      acc[decade] = (acc[decade] || 0) + 1
      return acc
    },
    {} as Record<number, number>,
  )

  const yearChartData = Object.entries(yearData).map(([decade, count]) => ({
    decade: `${decade}s`,
    count,
  }))

  const COLORS = ["#d97706", "#8b5cf6", "#f59e0b", "#3b82f6", "#10b981", "#ec4899"]

  const averageRating = (books.reduce((sum, book) => sum + book.rating, 0) / books.length).toFixed(1)

  const totalPages = books.reduce((sum, book) => sum + book.pages, 0)
  const averagePages = Math.round(totalPages / books.length)
  const mostProductiveAuthor = authors.reduce((prev, current) =>
    current.books.length > prev.books.length ? current : prev,
  )
  const newestBook = books.reduce((prev, current) => (current.year > prev.year ? current : prev))
  const oldestBook = books.reduce((prev, current) => (current.year < prev.year ? current : prev))

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl font-bold text-foreground mb-4 text-balance">Statistik Katalog Buku</h1>
          <p className="text-muted-foreground text-lg text-pretty">
            Analisis mendalam tentang koleksi buku dan aktivitas pembaca
          </p>
        </div>

        {/* Enhanced Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="text-center animate-slide-up hover:shadow-lg transition-all duration-300 group">
            <CardContent className="py-6">
              <BookOpen className="h-8 w-8 text-primary mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
              <div className="text-3xl font-bold text-foreground mb-2">
                <AnimatedCounter end={books.length} />
              </div>
              <div className="text-muted-foreground">Total Buku</div>
            </CardContent>
          </Card>
          <Card className="text-center animate-slide-up hover:shadow-lg transition-all duration-300 group">
            <CardContent className="py-6">
              <Users className="h-8 w-8 text-primary mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
              <div className="text-3xl font-bold text-foreground mb-2">
                <AnimatedCounter end={authors.length} />
              </div>
              <div className="text-muted-foreground">Penulis</div>
            </CardContent>
          </Card>
          <Card className="text-center animate-slide-up hover:shadow-lg transition-all duration-300 group">
            <CardContent className="py-6">
              <Star className="h-8 w-8 text-primary mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
              <div className="text-3xl font-bold text-foreground mb-2">{averageRating}</div>
              <div className="text-muted-foreground">Rating Rata-rata</div>
            </CardContent>
          </Card>
          <Card className="text-center animate-slide-up hover:shadow-lg transition-all duration-300 group">
            <CardContent className="py-6">
              <MessageSquare className="h-8 w-8 text-primary mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
              <div className="text-3xl font-bold text-foreground mb-2">
                <AnimatedCounter end={reviews.length} />
              </div>
              <div className="text-muted-foreground">Total Ulasan</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="text-center animate-slide-up hover:shadow-lg transition-all duration-300">
            <CardContent className="py-6">
              <Eye className="h-8 w-8 text-secondary mx-auto mb-4" />
              <div className="text-2xl font-bold text-foreground mb-2">
                <AnimatedCounter end={totalPages} />
              </div>
              <div className="text-muted-foreground">Total Halaman</div>
            </CardContent>
          </Card>
          <Card className="text-center animate-slide-up hover:shadow-lg transition-all duration-300">
            <CardContent className="py-6">
              <Calendar className="h-8 w-8 text-secondary mx-auto mb-4" />
              <div className="text-2xl font-bold text-foreground mb-2">{averagePages}</div>
              <div className="text-muted-foreground">Rata-rata Halaman</div>
            </CardContent>
          </Card>
          <Card className="text-center animate-slide-up hover:shadow-lg transition-all duration-300">
            <CardContent className="py-6">
              <Award className="h-8 w-8 text-secondary mx-auto mb-4" />
              <div className="text-lg font-bold text-foreground mb-2 text-balance">{mostProductiveAuthor.name}</div>
              <div className="text-muted-foreground">Penulis Terproduksi</div>
            </CardContent>
          </Card>
          <Card className="text-center animate-slide-up hover:shadow-lg transition-all duration-300">
            <CardContent className="py-6">
              <TrendingUp className="h-8 w-8 text-secondary mx-auto mb-4" />
              <div className="text-2xl font-bold text-foreground mb-2">{newestBook.year}</div>
              <div className="text-muted-foreground">Buku Terbaru</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Enhanced Genre Distribution */}
          <Card className="animate-fade-in hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Distribusi Genre
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={genreChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted))" />
                  <XAxis dataKey="genre" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Enhanced Rating Distribution */}
          <Card className="animate-fade-in hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5" />
                Distribusi Rating
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={ratingChartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ rating, percent }) => `${rating} (${(percent * 100).toFixed(0)}%)`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="count"
                  >
                    {ratingChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-12 animate-slide-up hover:shadow-lg transition-all duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Tren Aktivitas Bulanan
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted))" />
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="books"
                  stackId="1"
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary))"
                  fillOpacity={0.6}
                  name="Buku"
                />
                <Area
                  type="monotone"
                  dataKey="reviews"
                  stackId="1"
                  stroke="hsl(var(--secondary))"
                  fill="hsl(var(--secondary))"
                  fillOpacity={0.6}
                  name="Ulasan"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Enhanced Publication Timeline */}
        <Card className="mb-12 animate-slide-up hover:shadow-lg transition-all duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Timeline Publikasi
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={yearChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted))" />
                <XAxis dataKey="decade" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="count"
                  stroke="hsl(var(--secondary))"
                  strokeWidth={3}
                  dot={{ fill: "hsl(var(--secondary))", strokeWidth: 2, r: 6 }}
                  activeDot={{ r: 8, stroke: "hsl(var(--secondary))", strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Enhanced Top Books with better styling */}
        <Card className="animate-fade-in hover:shadow-lg transition-all duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5" />
              Buku dengan Rating Tertinggi
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {books
                .sort((a, b) => b.rating - a.rating)
                .slice(0, 5)
                .map((book, index) => (
                  <div
                    key={book.id}
                    className="flex items-center justify-between p-4 bg-card rounded-lg border hover:shadow-md transition-all duration-300 group"
                  >
                    <div className="flex items-center space-x-4">
                      <div
                        className={`text-2xl font-bold ${
                          index === 0
                            ? "text-yellow-500"
                            : index === 1
                              ? "text-gray-400"
                              : index === 2
                                ? "text-amber-600"
                                : "text-primary"
                        } group-hover:scale-110 transition-transform duration-300`}
                      >
                        #{index + 1}
                      </div>
                      <div>
                        <h3 className="font-semibold text-balance">{book.title}</h3>
                        <p className="text-sm text-muted-foreground">oleh {book.author}</p>
                        <p className="text-xs text-muted-foreground">
                          {book.genre} • {book.year}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                      <span className="font-semibold">{book.rating}</span>
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
