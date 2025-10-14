import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Users, Calendar, Coffee, BookOpen } from "lucide-react"
import Image from "next/image"

export default function CampusLifePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[400px] bg-gradient-to-r from-primary to-primary/80">
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative container mx-auto px-4 h-full flex items-center">
            <div className="text-white max-w-3xl">
              <h1 className="text-5xl font-bold mb-4 text-balance">Campus Life</h1>
              <p className="text-xl text-balance">
                Experience a vibrant community where learning meets practical skills development
              </p>
            </div>
          </div>
        </section>

        {/* Overview Section */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-primary">Life at Bugema Vocational School</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our campus provides a dynamic environment where students develop both technical skills and life
                experiences. From hands-on workshops to social activities, every day offers opportunities for growth and
                connection.
              </p>
            </div>

            <div className="mb-12 max-w-5xl mx-auto">
              <Image
                src="/vocational-school-students-in-workshop-learning-pr.jpg"
                alt="Students engaged in campus activities"
                width={1200}
                height={400}
                className="rounded-lg w-full object-cover"
              />
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              <Card>
                <CardContent className="pt-6">
                  <Users className="w-12 h-12 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Diverse Community</h3>
                  <p className="text-sm text-muted-foreground">
                    Students from across Uganda and beyond create a rich cultural environment
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <Calendar className="w-12 h-12 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Events & Activities</h3>
                  <p className="text-sm text-muted-foreground">
                    Regular workshops, seminars, and social events throughout the academic year
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <Coffee className="w-12 h-12 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Modern Facilities</h3>
                  <p className="text-sm text-muted-foreground">
                    Well-equipped cafeteria, common areas, and recreational spaces
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <BookOpen className="w-12 h-12 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Learning Support</h3>
                  <p className="text-sm text-muted-foreground">
                    Library, study groups, and peer mentoring programs available
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Daily Life Section */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12 text-primary">A Day in the Life</h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-xl mb-2 text-primary">Morning Sessions</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Classes begin at 8:00 AM with practical workshops and theory sessions. Our state-of-the-art
                    workshops provide hands-on experience with modern equipment and tools.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-xl mb-2 text-primary">Lunch Break</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Students gather at the cafeteria for affordable, nutritious meals. It's a time to relax, socialize,
                    and recharge for afternoon activities.
                  </p>
                </div>
              </div>
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-xl mb-2 text-primary">Afternoon Activities</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Afternoon sessions include practical training, project work, and skill development workshops.
                    Students work on real-world projects to build their portfolios.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-xl mb-2 text-primary">Evening Programs</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Evening hours offer club meetings, sports activities, and study groups. The library remains open for
                    students who need additional study time.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 max-w-5xl mx-auto">
              <Image
                src="/vocational-students-in-cafeteria-socializing-durin.jpg"
                alt="Students during lunch break"
                width={1200}
                height={400}
                className="rounded-lg w-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Campus Facilities */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12 text-primary">Campus Facilities</h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-lg mb-3">Workshops & Labs</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Welding and fabrication workshop</li>
                    <li>• Electrical installation lab</li>
                    <li>• Electronics technology lab</li>
                    <li>• Carpentry and joinery workshop</li>
                    <li>• Tailoring and fashion design studio</li>
                    <li>• Computer labs with modern software</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-lg mb-3">Student Services</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Cafeteria and dining hall</li>
                    <li>• Library and resource center</li>
                    <li>• Health clinic</li>
                    <li>• Counseling services</li>
                    <li>• Career guidance office</li>
                    <li>• Student lounge areas</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-lg mb-3">Recreation</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Sports fields and courts</li>
                    <li>• Gymnasium</li>
                    <li>• Common recreation areas</li>
                    <li>• Music and arts spaces</li>
                    <li>• Outdoor gathering areas</li>
                    <li>• Prayer and meditation rooms</li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <div className="mt-12 max-w-5xl mx-auto">
              <Image
                src="/modern-vocational-school-workshop-with-equipment-a.jpg"
                alt="Campus workshop facilities"
                width={1200}
                height={400}
                className="rounded-lg w-full object-cover"
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
