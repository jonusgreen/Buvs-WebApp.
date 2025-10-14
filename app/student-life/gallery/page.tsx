"use client"

import { useState } from "react"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search } from "lucide-react"

const categories = [
  { id: "all", label: "All", icon: "📷" },
  { id: "campus", label: "Campus", icon: "🏫" },
  { id: "students", label: "Students Life", icon: "👥" },
  { id: "events", label: "Events", icon: "🎉" },
  { id: "facilities", label: "Facilities", icon: "🏗️" },
  { id: "sports", label: "Sports", icon: "⚽" },
  { id: "workshops", label: "Workshops", icon: "🔧" },
]

const galleryImages = [
  {
    id: 1,
    src: "/vocational-school-students-in-workshop-learning-pr.jpg",
    title: "Welding Workshop Training",
    category: "workshops",
    date: "2024-01-15",
  },
  {
    id: 2,
    src: "/vocational-students-in-cafeteria-socializing-durin.jpg",
    title: "Students in Cafeteria",
    category: "students",
    date: "2024-01-20",
  },
  {
    id: 3,
    src: "/modern-vocational-school-workshop-with-equipment-a.jpg",
    title: "Modern Workshop Facilities",
    category: "facilities",
    date: "2024-01-10",
  },
  {
    id: 4,
    src: "/modern-student-hostel-building-exterior-with-stude.jpg",
    title: "Student Accommodation",
    category: "campus",
    date: "2024-02-01",
  },
  {
    id: 5,
    src: "/clean-student-hostel-room-with-beds-and-study-desk.jpg",
    title: "Hostel Room Interior",
    category: "facilities",
    date: "2024-02-05",
  },
  {
    id: 6,
    src: "/student-hostel-common-area-with-students-studying.jpg",
    title: "Common Study Area",
    category: "students",
    date: "2024-02-10",
  },
  {
    id: 7,
    src: "/vocational-school-sports-field-with-students-playi.jpg",
    title: "Sports Activities",
    category: "sports",
    date: "2024-01-25",
  },
  {
    id: 8,
    src: "/vocational-school-basketball-court-with-students-p.jpg",
    title: "Basketball Court",
    category: "sports",
    date: "2024-01-28",
  },
  {
    id: 9,
    src: "/vocational-school-gym-with-modern-equipment-and-st.jpg",
    title: "Fitness Center",
    category: "facilities",
    date: "2024-02-15",
  },
  {
    id: 10,
    src: "/vocational-students-working-on-electrical-installa.jpg",
    title: "Electrical Installation Training",
    category: "workshops",
    date: "2024-01-18",
  },
  {
    id: 11,
    src: "/vocational-students-in-carpentry-workshop-building.jpg",
    title: "Carpentry Workshop",
    category: "workshops",
    date: "2024-01-22",
  },
  {
    id: 12,
    src: "/vocational-school-graduation-ceremony-with-student.jpg",
    title: "Graduation Ceremony",
    category: "events",
    date: "2024-03-01",
  },
  {
    id: 13,
    src: "/vocational-students-in-computer-lab-learning-ICT-s.jpg",
    title: "ICT Computer Lab",
    category: "facilities",
    date: "2024-02-20",
  },
  {
    id: 14,
    src: "/vocational-school-library-with-students-reading-an.jpg",
    title: "School Library",
    category: "campus",
    date: "2024-02-12",
  },
  {
    id: 15,
    src: "/vocational-students-participating-in-cultural-even.jpg",
    title: "Cultural Event",
    category: "events",
    date: "2024-02-28",
  },
]

export default function GalleryPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [sortBy, setSortBy] = useState("newest")

  const filteredImages = galleryImages
    .filter((img) => {
      const matchesCategory = selectedCategory === "all" || img.category === selectedCategory
      const matchesSearch =
        searchQuery === "" ||
        img.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        img.category.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesCategory && matchesSearch
    })
    .sort((a, b) => {
      if (sortBy === "newest") {
        return new Date(b.date).getTime() - new Date(a.date).getTime()
      } else {
        return new Date(a.date).getTime() - new Date(b.date).getTime()
      }
    })

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <div className="relative h-64 bg-gradient-to-r from-primary to-primary/80">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">University Gallery</h1>
          <p className="text-lg text-white/90">Explore our campus life through photos</p>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="bg-muted/30 py-6 border-b">
        <div className="container mx-auto px-4">
          <div className="bg-card rounded-lg shadow-md p-6">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              {/* Search Bar */}
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search by title, description, or tags..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Sort Dropdown */}
              <div className="w-full md:w-48">
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sort By" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Date (Newest)</SelectItem>
                    <SelectItem value="oldest">Date (Oldest)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category.id)}
                  className="gap-2"
                >
                  <span>{category.icon}</span>
                  {category.label}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="flex-1 py-12 bg-background">
        <div className="container mx-auto px-4">
          {filteredImages.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredImages.map((image) => (
                <div
                  key={image.id}
                  className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300 bg-card"
                >
                  <div className="aspect-square relative overflow-hidden">
                    <Image
                      src={image.src || "/placeholder.svg"}
                      alt={image.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="font-semibold text-lg mb-1">{image.title}</h3>
                    <p className="text-sm text-white/80 capitalize">{image.category}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="w-32 h-32 bg-muted rounded-full flex items-center justify-center mb-6">
                <Search className="w-16 h-16 text-muted-foreground" />
              </div>
              <h3 className="text-2xl font-semibold text-foreground mb-2">No images found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  )
}
