import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BookOpen, Users, Star, Target, Heart, Award } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl font-bold text-foreground mb-4">Tentang Katalog Buku</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Perpustakaan digital terdepan yang menghadirkan koleksi buku terlengkap dari penulis Indonesia dan
            internasional
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <Card className="animate-slide-up">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Target className="mr-2 h-5 w-5 text-primary" />
                Misi Kami
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                Menyediakan akses mudah dan terjangkau ke koleksi buku berkualitas tinggi untuk meningkatkan literasi
                dan pengetahuan masyarakat Indonesia. Kami berkomitmen untuk menjadi jembatan antara pembaca dan
                karya-karya terbaik dari penulis lokal maupun internasional.
              </p>
            </CardContent>
          </Card>

          <Card className="animate-slide-up">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Heart className="mr-2 h-5 w-5 text-primary" />
                Visi Kami
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                Menjadi platform katalog buku digital terdepan di Indonesia yang menginspirasi budaya membaca dan
                mendukung perkembangan literatur Indonesia. Kami ingin menciptakan komunitas pembaca yang aktif dan
                berkontribusi dalam memajukan dunia literasi.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Features */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-8">Mengapa Memilih Kami?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center animate-fade-in">
              <CardContent className="py-8">
                <BookOpen className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-4">Koleksi Lengkap</h3>
                <p className="text-muted-foreground">
                  Ribuan buku dari berbagai genre dan penulis terbaik Indonesia dan dunia
                </p>
              </CardContent>
            </Card>

            <Card className="text-center animate-fade-in">
              <CardContent className="py-8">
                <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-4">Komunitas Aktif</h3>
                <p className="text-muted-foreground">
                  Bergabung dengan ribuan pembaca lain dan berbagi ulasan serta rekomendasi
                </p>
              </CardContent>
            </Card>

            <Card className="text-center animate-fade-in">
              <CardContent className="py-8">
                <Star className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-4">Kualitas Terjamin</h3>
                <p className="text-muted-foreground">
                  Setiap buku telah dikurasi dengan cermat untuk memastikan kualitas dan relevansi
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Team */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-8">Tim Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center animate-slide-up">
              <CardContent className="py-8">
                <div className="w-24 h-24 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-12 w-12 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Tim Kurasi</h3>
                <p className="text-muted-foreground">
                  Ahli literatur yang memilih dan mengevaluasi setiap buku dalam koleksi kami
                </p>
              </CardContent>
            </Card>

            <Card className="text-center animate-slide-up">
              <CardContent className="py-8">
                <div className="w-24 h-24 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Award className="h-12 w-12 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Tim Teknologi</h3>
                <p className="text-muted-foreground">
                  Developer berpengalaman yang membangun platform yang mudah digunakan
                </p>
              </CardContent>
            </Card>

            <Card className="text-center animate-slide-up">
              <CardContent className="py-8">
                <div className="w-24 h-24 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Heart className="h-12 w-12 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Tim Komunitas</h3>
                <p className="text-muted-foreground">Pengelola komunitas yang memfasilitasi interaksi antar pembaca</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA */}
        <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 border-none animate-fade-in">
          <CardContent className="text-center py-12">
            <h2 className="text-3xl font-bold mb-4">Bergabunglah dengan Kami</h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Mulai petualangan literatur Anda bersama ribuan pembaca lainnya. Temukan buku-buku terbaik dan bagikan
              pengalaman membaca Anda.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg">Mulai Jelajahi Buku</Button>
              <Button variant="outline" size="lg">
                Hubungi Kami
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
