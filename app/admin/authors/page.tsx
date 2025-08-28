"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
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
import { Plus, Search, Edit, Trash2, Calendar, BookOpen } from "lucide-react"
import { authors as initialAuthors } from "@/data/authors"
import { useLocalStorage } from "@/hooks/useLocalStorage"
import ProtectedRoute from "@/components/ProtectedRoute"
import AdminLayout from "@/components/AdminLayout"

interface Author {
  id: number
  name: string
  bio: string
  photo: string
  birthYear: number
  books: string[]
}

function AuthorsManagementContent() {
  const [authors, setAuthors] = useLocalStorage<Author[]>("admin_authors", initialAuthors)
  const [searchTerm, setSearchTerm] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingAuthor, setEditingAuthor] = useState<Author | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    bio: "",
    photo: "",
    birthYear: new Date().getFullYear() - 30,
    books: [] as string[],
    newBook: "",
  })

  const filteredAuthors = authors.filter((author) => author.name.toLowerCase().includes(searchTerm.toLowerCase()))

  const resetForm = () => {
    setFormData({
      name: "",
      bio: "",
      photo: "",
      birthYear: new Date().getFullYear() - 30,
      books: [],
      newBook: "",
    })
  }

  const addBook = () => {
    if (formData.newBook.trim()) {
      setFormData({
        ...formData,
        books: [...formData.books, formData.newBook.trim()],
        newBook: "",
      })
    }
  }

  const removeBook = (index: number) => {
    setFormData({
      ...formData,
      books: formData.books.filter((_, i) => i !== index),
    })
  }

  const handleAdd = () => {
    if (!formData.name || !formData.bio) return

    const newAuthor: Author = {
      id: Math.max(...authors.map((a) => a.id)) + 1,
      name: formData.name,
      bio: formData.bio,
      photo: formData.photo,
      birthYear: formData.birthYear,
      books: formData.books,
    }

    setAuthors([...authors, newAuthor])
    setIsAddDialogOpen(false)
    resetForm()
  }

  const handleEdit = (author: Author) => {
    setEditingAuthor(author)
    setFormData({
      name: author.name,
      bio: author.bio,
      photo: author.photo,
      birthYear: author.birthYear,
      books: [...author.books],
      newBook: "",
    })
  }

  const handleUpdate = () => {
    if (!editingAuthor || !formData.name || !formData.bio) return

    const updatedAuthors = authors.map((author) =>
      author.id === editingAuthor.id
        ? {
            ...editingAuthor,
            name: formData.name,
            bio: formData.bio,
            photo: formData.photo,
            birthYear: formData.birthYear,
            books: formData.books,
          }
        : author,
    )

    setAuthors(updatedAuthors)
    setEditingAuthor(null)
    resetForm()
  }

  const handleDelete = (id: number) => {
    setAuthors(authors.filter((author) => author.id !== id))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Kelola Penulis</h2>
          <p className="text-muted-foreground">Tambah, edit, dan hapus profil penulis</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Tambah Penulis
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Tambah Penulis Baru</DialogTitle>
              <DialogDescription>Masukkan informasi penulis yang akan ditambahkan</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nama Penulis</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Masukkan nama penulis"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="birthYear">Tahun Lahir</Label>
                  <Input
                    id="birthYear"
                    type="number"
                    value={formData.birthYear}
                    onChange={(e) => setFormData({ ...formData, birthYear: Number.parseInt(e.target.value) })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="photo">URL Foto</Label>
                <Input
                  id="photo"
                  value={formData.photo}
                  onChange={(e) => setFormData({ ...formData, photo: e.target.value })}
                  placeholder="URL foto penulis"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bio">Biografi</Label>
                <Textarea
                  id="bio"
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  placeholder="Masukkan biografi penulis"
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label>Karya Terkenal</Label>
                <div className="flex gap-2">
                  <Input
                    value={formData.newBook}
                    onChange={(e) => setFormData({ ...formData, newBook: e.target.value })}
                    placeholder="Nama buku"
                    onKeyPress={(e) => e.key === "Enter" && addBook()}
                  />
                  <Button type="button" onClick={addBook}>
                    Tambah
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.books.map((book, index) => (
                    <Badge key={index} variant="secondary" className="cursor-pointer" onClick={() => removeBook(index)}>
                      {book} ×
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Batal
              </Button>
              <Button onClick={handleAdd}>Tambah Penulis</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-6">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Cari nama penulis..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Authors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAuthors.map((author) => (
          <Card key={author.id}>
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 w-20 h-20 rounded-full overflow-hidden">
                <img
                  src={author.photo || "/placeholder.svg"}
                  alt={author.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardTitle className="text-lg">{author.name}</CardTitle>
              <div className="flex items-center justify-center text-muted-foreground">
                <Calendar className="h-4 w-4 mr-2" />
                <span className="text-sm">Lahir {author.birthYear}</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground line-clamp-3">{author.bio}</p>

              <div>
                <h4 className="font-semibold mb-2 flex items-center text-sm">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Karya ({author.books.length})
                </h4>
                <div className="flex flex-wrap gap-1">
                  {author.books.slice(0, 3).map((book) => (
                    <Badge key={book} variant="outline" className="text-xs">
                      {book}
                    </Badge>
                  ))}
                  {author.books.length > 3 && (
                    <Badge variant="secondary" className="text-xs">
                      +{author.books.length - 3}
                    </Badge>
                  )}
                </div>
              </div>

              <div className="flex gap-2">
                <Dialog open={editingAuthor?.id === author.id} onOpenChange={(open) => !open && setEditingAuthor(null)}>
                  <DialogTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 bg-transparent"
                      onClick={() => handleEdit(author)}
                    >
                      <Edit className="h-4 w-4 mr-2" />
                      Edit
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>Edit Penulis</DialogTitle>
                      <DialogDescription>Perbarui informasi penulis</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="edit-name">Nama Penulis</Label>
                          <Input
                            id="edit-name"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="edit-birthYear">Tahun Lahir</Label>
                          <Input
                            id="edit-birthYear"
                            type="number"
                            value={formData.birthYear}
                            onChange={(e) => setFormData({ ...formData, birthYear: Number.parseInt(e.target.value) })}
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="edit-photo">URL Foto</Label>
                        <Input
                          id="edit-photo"
                          value={formData.photo}
                          onChange={(e) => setFormData({ ...formData, photo: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="edit-bio">Biografi</Label>
                        <Textarea
                          id="edit-bio"
                          value={formData.bio}
                          onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                          rows={3}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Karya Terkenal</Label>
                        <div className="flex gap-2">
                          <Input
                            value={formData.newBook}
                            onChange={(e) => setFormData({ ...formData, newBook: e.target.value })}
                            placeholder="Nama buku"
                            onKeyPress={(e) => e.key === "Enter" && addBook()}
                          />
                          <Button type="button" onClick={addBook}>
                            Tambah
                          </Button>
                        </div>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {formData.books.map((book, index) => (
                            <Badge
                              key={index}
                              variant="secondary"
                              className="cursor-pointer"
                              onClick={() => removeBook(index)}
                            >
                              {book} ×
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setEditingAuthor(null)}>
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
                      <AlertDialogTitle>Hapus Penulis</AlertDialogTitle>
                      <AlertDialogDescription>
                        Apakah Anda yakin ingin menghapus penulis "{author.name}"? Tindakan ini tidak dapat dibatalkan.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Batal</AlertDialogCancel>
                      <AlertDialogAction onClick={() => handleDelete(author.id)}>Hapus</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredAuthors.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <p className="text-muted-foreground">Tidak ada penulis yang ditemukan</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export default function AdminAuthorsPage() {
  return (
    <ProtectedRoute>
      <AdminLayout>
        <AuthorsManagementContent />
      </AdminLayout>
    </ProtectedRoute>
  )
}
