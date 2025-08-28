"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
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
import { Plus, Search, Edit, Trash2, Star } from "lucide-react"
import { books as initialBooks } from "@/data/books"
import { useLocalStorage } from "@/hooks/useLocalStorage"
import ProtectedRoute from "@/components/ProtectedRoute"
import AdminLayout from "@/components/AdminLayout"

interface Book {
  id: number
  title: string
  author: string
  year: number
  genre: string
  rating: number
  cover: string
  description: string
}

function BooksManagementContent() {
  const [books, setBooks] = useLocalStorage<Book[]>("admin_books", initialBooks)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedGenre, setSelectedGenre] = useState("all")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingBook, setEditingBook] = useState<Book | null>(null)
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    year: new Date().getFullYear(),
    genre: "",
    rating: 5,
    cover: "",
    description: "",
  })

  const genres = [...new Set(books.map((book) => book.genre))]

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesGenre = selectedGenre === "all" || book.genre === selectedGenre
    return matchesSearch && matchesGenre
  })

  const resetForm = () => {
    setFormData({
      title: "",
      author: "",
      year: new Date().getFullYear(),
      genre: "",
      rating: 5,
      cover: "",
      description: "",
    })
  }

  const handleAdd = () => {
    if (!formData.title || !formData.author || !formData.genre) return

    const newBook: Book = {
      id: Math.max(...books.map((b) => b.id)) + 1,
      ...formData,
    }

    setBooks([...books, newBook])
    setIsAddDialogOpen(false)
    resetForm()
  }

  const handleEdit = (book: Book) => {
    setEditingBook(book)
    setFormData({
      title: book.title,
      author: book.author,
      year: book.year,
      genre: book.genre,
      rating: book.rating,
      cover: book.cover,
      description: book.description,
    })
  }

  const handleUpdate = () => {
    if (!editingBook || !formData.title || !formData.author || !formData.genre) return

    const updatedBooks = books.map((book) => (book.id === editingBook.id ? { ...editingBook, ...formData } : book))

    setBooks(updatedBooks)
    setEditingBook(null)
    resetForm()
  }

  const handleDelete = (id: number) => {
    setBooks(books.filter((book) => book.id !== id))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Kelola Buku</h2>
          <p className="text-muted-foreground">Tambah, edit, dan hapus buku dari katalog</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Tambah Buku
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Tambah Buku Baru</DialogTitle>
              <DialogDescription>Masukkan informasi buku yang akan ditambahkan ke katalog</DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title">Judul Buku</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Masukkan judul buku"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="author">Penulis</Label>
                <Input
                  id="author"
                  value={formData.author}
                  onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                  placeholder="Masukkan nama penulis"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="year">Tahun Terbit</Label>
                <Input
                  id="year"
                  type="number"
                  value={formData.year}
                  onChange={(e) => setFormData({ ...formData, year: Number.parseInt(e.target.value) })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="genre">Genre</Label>
                <Select value={formData.genre} onValueChange={(value) => setFormData({ ...formData, genre: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih genre" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Fiksi">Fiksi</SelectItem>
                    <SelectItem value="Sejarah">Sejarah</SelectItem>
                    <SelectItem value="Religi">Religi</SelectItem>
                    <SelectItem value="Romance">Romance</SelectItem>
                    <SelectItem value="Inspirasi">Inspirasi</SelectItem>
                    <SelectItem value="Budaya">Budaya</SelectItem>
                    <SelectItem value="Realisme Magis">Realisme Magis</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="rating">Rating</Label>
                <Select
                  value={formData.rating.toString()}
                  onValueChange={(value) => setFormData({ ...formData, rating: Number.parseFloat(value) })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5">5.0</SelectItem>
                    <SelectItem value="4.9">4.9</SelectItem>
                    <SelectItem value="4.8">4.8</SelectItem>
                    <SelectItem value="4.7">4.7</SelectItem>
                    <SelectItem value="4.6">4.6</SelectItem>
                    <SelectItem value="4.5">4.5</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="cover">URL Cover</Label>
                <Input
                  id="cover"
                  value={formData.cover}
                  onChange={(e) => setFormData({ ...formData, cover: e.target.value })}
                  placeholder="URL gambar cover buku"
                />
              </div>
              <div className="col-span-2 space-y-2">
                <Label htmlFor="description">Deskripsi</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Masukkan deskripsi buku"
                  rows={3}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Batal
              </Button>
              <Button onClick={handleAdd}>Tambah Buku</Button>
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
                  placeholder="Cari judul atau penulis..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={selectedGenre} onValueChange={setSelectedGenre}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Pilih Genre" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Genre</SelectItem>
                {genres.map((genre) => (
                  <SelectItem key={genre} value={genre}>
                    {genre}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Books List */}
      <div className="grid gap-4">
        {filteredBooks.map((book) => (
          <Card key={book.id}>
            <CardContent className="p-6">
              <div className="flex gap-6">
                <div className="w-20 h-28 flex-shrink-0 overflow-hidden rounded-md">
                  <img src={book.cover || "/placeholder.svg"} alt={book.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-semibold">{book.title}</h3>
                      <p className="text-muted-foreground">oleh {book.author}</p>
                      <p className="text-sm text-muted-foreground">{book.year}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <div className="flex items-center">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="ml-1 text-sm font-medium">{book.rating}</span>
                        </div>
                        <Badge variant="secondary">{book.genre}</Badge>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Dialog open={editingBook?.id === book.id} onOpenChange={(open) => !open && setEditingBook(null)}>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm" onClick={() => handleEdit(book)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>Edit Buku</DialogTitle>
                            <DialogDescription>Perbarui informasi buku</DialogDescription>
                          </DialogHeader>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="edit-title">Judul Buku</Label>
                              <Input
                                id="edit-title"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="edit-author">Penulis</Label>
                              <Input
                                id="edit-author"
                                value={formData.author}
                                onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="edit-year">Tahun Terbit</Label>
                              <Input
                                id="edit-year"
                                type="number"
                                value={formData.year}
                                onChange={(e) => setFormData({ ...formData, year: Number.parseInt(e.target.value) })}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="edit-genre">Genre</Label>
                              <Select
                                value={formData.genre}
                                onValueChange={(value) => setFormData({ ...formData, genre: value })}
                              >
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="Fiksi">Fiksi</SelectItem>
                                  <SelectItem value="Sejarah">Sejarah</SelectItem>
                                  <SelectItem value="Religi">Religi</SelectItem>
                                  <SelectItem value="Romance">Romance</SelectItem>
                                  <SelectItem value="Inspirasi">Inspirasi</SelectItem>
                                  <SelectItem value="Budaya">Budaya</SelectItem>
                                  <SelectItem value="Realisme Magis">Realisme Magis</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="edit-rating">Rating</Label>
                              <Select
                                value={formData.rating.toString()}
                                onValueChange={(value) =>
                                  setFormData({ ...formData, rating: Number.parseFloat(value) })
                                }
                              >
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="5">5.0</SelectItem>
                                  <SelectItem value="4.9">4.9</SelectItem>
                                  <SelectItem value="4.8">4.8</SelectItem>
                                  <SelectItem value="4.7">4.7</SelectItem>
                                  <SelectItem value="4.6">4.6</SelectItem>
                                  <SelectItem value="4.5">4.5</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="edit-cover">URL Cover</Label>
                              <Input
                                id="edit-cover"
                                value={formData.cover}
                                onChange={(e) => setFormData({ ...formData, cover: e.target.value })}
                              />
                            </div>
                            <div className="col-span-2 space-y-2">
                              <Label htmlFor="edit-description">Deskripsi</Label>
                              <Textarea
                                id="edit-description"
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                rows={3}
                              />
                            </div>
                          </div>
                          <DialogFooter>
                            <Button variant="outline" onClick={() => setEditingBook(null)}>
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
                            <AlertDialogTitle>Hapus Buku</AlertDialogTitle>
                            <AlertDialogDescription>
                              Apakah Anda yakin ingin menghapus buku "{book.title}"? Tindakan ini tidak dapat
                              dibatalkan.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Batal</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleDelete(book.id)}>Hapus</AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-3 line-clamp-2">{book.description}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredBooks.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <p className="text-muted-foreground">Tidak ada buku yang ditemukan</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export default function AdminBooksPage() {
  return (
    <ProtectedRoute>
      <AdminLayout>
        <BooksManagementContent />
      </AdminLayout>
    </ProtectedRoute>
  )
}
