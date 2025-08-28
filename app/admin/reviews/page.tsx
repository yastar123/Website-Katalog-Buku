"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Badge } from "@/components/ui/badge"
import { Plus, Search, Edit, Trash2, Star, Calendar, User } from "lucide-react"
import { reviews as initialReviews } from "@/data/reviews"
import { books } from "@/data/books"
import { useLocalStorage } from "@/hooks/useLocalStorage"
import ProtectedRoute from "@/components/ProtectedRoute"
import AdminLayout from "@/components/AdminLayout"

interface Review {
  id: number
  bookId: number
  bookTitle: string
  reviewer: string
  rating: number
  comment: string
  date: string
}

function ReviewsManagementContent() {
  const [reviews, setReviews] = useLocalStorage<Review[]>("admin_reviews", initialReviews)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedRating, setSelectedRating] = useState("all")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingReview, setEditingReview] = useState<Review | null>(null)
  const [formData, setFormData] = useState({
    bookId: 0,
    bookTitle: "",
    reviewer: "",
    rating: 5,
    comment: "",
  })

  const filteredReviews = reviews.filter((review) => {
    const matchesSearch =
      review.bookTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      review.reviewer.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRating = selectedRating === "all" || review.rating.toString() === selectedRating
    return matchesSearch && matchesRating
  })

  const resetForm = () => {
    setFormData({
      bookId: 0,
      bookTitle: "",
      reviewer: "",
      rating: 5,
      comment: "",
    })
  }

  const handleBookSelect = (bookId: string) => {
    const book = books.find((b) => b.id.toString() === bookId)
    if (book) {
      setFormData({
        ...formData,
        bookId: book.id,
        bookTitle: book.title,
      })
    }
  }

  const handleAdd = () => {
    if (!formData.bookId || !formData.reviewer || !formData.comment) return

    const newReview: Review = {
      id: Math.max(...reviews.map((r) => r.id)) + 1,
      bookId: formData.bookId,
      bookTitle: formData.bookTitle,
      reviewer: formData.reviewer,
      rating: formData.rating,
      comment: formData.comment,
      date: new Date().toISOString().split("T")[0],
    }

    setReviews([...reviews, newReview])
    setIsAddDialogOpen(false)
    resetForm()
  }

  const handleEdit = (review: Review) => {
    setEditingReview(review)
    setFormData({
      bookId: review.bookId,
      bookTitle: review.bookTitle,
      reviewer: review.reviewer,
      rating: review.rating,
      comment: review.comment,
    })
  }

  const handleUpdate = () => {
    if (!editingReview || !formData.reviewer || !formData.comment) return

    const updatedReviews = reviews.map((review) =>
      review.id === editingReview.id
        ? {
            ...editingReview,
            reviewer: formData.reviewer,
            rating: formData.rating,
            comment: formData.comment,
          }
        : review,
    )

    setReviews(updatedReviews)
    setEditingReview(null)
    resetForm()
  }

  const handleDelete = (id: number) => {
    setReviews(reviews.filter((review) => review.id !== id))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Kelola Ulasan</h2>
          <p className="text-muted-foreground">Moderasi dan kelola ulasan pembaca</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Tambah Ulasan
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Tambah Ulasan Baru</DialogTitle>
              <DialogDescription>Masukkan ulasan baru untuk buku</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="book">Pilih Buku</Label>
                <Select onValueChange={handleBookSelect}>
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih buku" />
                  </SelectTrigger>
                  <SelectContent>
                    {books.map((book) => (
                      <SelectItem key={book.id} value={book.id.toString()}>
                        {book.title} - {book.author}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="reviewer">Nama Reviewer</Label>
                  <Input
                    id="reviewer"
                    value={formData.reviewer}
                    onChange={(e) => setFormData({ ...formData, reviewer: e.target.value })}
                    placeholder="Masukkan nama reviewer"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="rating">Rating</Label>
                  <Select
                    value={formData.rating.toString()}
                    onValueChange={(value) => setFormData({ ...formData, rating: Number.parseInt(value) })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="5">5 Bintang</SelectItem>
                      <SelectItem value="4">4 Bintang</SelectItem>
                      <SelectItem value="3">3 Bintang</SelectItem>
                      <SelectItem value="2">2 Bintang</SelectItem>
                      <SelectItem value="1">1 Bintang</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="comment">Komentar</Label>
                <Textarea
                  id="comment"
                  value={formData.comment}
                  onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                  placeholder="Masukkan ulasan"
                  rows={4}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Batal
              </Button>
              <Button onClick={handleAdd}>Tambah Ulasan</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Cari buku atau reviewer..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={selectedRating} onValueChange={setSelectedRating}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter Rating" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Rating</SelectItem>
                <SelectItem value="5">5 Bintang</SelectItem>
                <SelectItem value="4">4 Bintang</SelectItem>
                <SelectItem value="3">3 Bintang</SelectItem>
                <SelectItem value="2">2 Bintang</SelectItem>
                <SelectItem value="1">1 Bintang</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Reviews List */}
      <div className="space-y-4">
        {filteredReviews.map((review) => (
          <Card key={review.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg">{review.bookTitle}</CardTitle>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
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
                <div className="flex items-center gap-4">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                      />
                    ))}
                    <Badge variant="secondary" className="ml-2">
                      {review.rating}/5
                    </Badge>
                  </div>
                  <div className="flex gap-2">
                    <Dialog
                      open={editingReview?.id === review.id}
                      onOpenChange={(open) => !open && setEditingReview(null)}
                    >
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm" onClick={() => handleEdit(review)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>Edit Ulasan</DialogTitle>
                          <DialogDescription>Perbarui ulasan</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <Label>Buku</Label>
                            <Input value={formData.bookTitle} disabled />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="edit-reviewer">Nama Reviewer</Label>
                              <Input
                                id="edit-reviewer"
                                value={formData.reviewer}
                                onChange={(e) => setFormData({ ...formData, reviewer: e.target.value })}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="edit-rating">Rating</Label>
                              <Select
                                value={formData.rating.toString()}
                                onValueChange={(value) => setFormData({ ...formData, rating: Number.parseInt(value) })}
                              >
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="5">5 Bintang</SelectItem>
                                  <SelectItem value="4">4 Bintang</SelectItem>
                                  <SelectItem value="3">3 Bintang</SelectItem>
                                  <SelectItem value="2">2 Bintang</SelectItem>
                                  <SelectItem value="1">1 Bintang</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="edit-comment">Komentar</Label>
                            <Textarea
                              id="edit-comment"
                              value={formData.comment}
                              onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                              rows={4}
                            />
                          </div>
                        </div>
                        <DialogFooter>
                          <Button variant="outline" onClick={() => setEditingReview(null)}>
                            Batal
                          </Button>
                          <Button onClick={handleUpdate}>Simpan Perubahan</Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>

                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="outline" size="sm">
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Hapus Ulasan</AlertDialogTitle>
                          <AlertDialogDescription>
                            Apakah Anda yakin ingin menghapus ulasan ini? Tindakan ini tidak dapat dibatalkan.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Batal</AlertDialogCancel>
                          <AlertDialogAction onClick={() => handleDelete(review.id)}>Hapus</AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">{review.comment}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredReviews.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <p className="text-muted-foreground">Tidak ada ulasan yang ditemukan</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export default function AdminReviewsPage() {
  return (
    <ProtectedRoute>
      <AdminLayout>
        <ReviewsManagementContent />
      </AdminLayout>
    </ProtectedRoute>
  )
}
