import { Card } from "@/components/ui/card"
import { BookOpen, Target, Lightbulb } from "lucide-react"
import { Button } from "@/components/ui/button"

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-3">Hands-On Training</h3>
            <p className="text-muted-foreground leading-relaxed">
              Our vocational programs emphasize practical, hands-on training that prepares students for immediate
              employment in their chosen fields with real-world skills.
            </p>
          </Card>

          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-3">Mission</h3>
            <p className="text-muted-foreground leading-relaxed">
              To provide quality vocational and technical education that equips students with practical skills,
              entrepreneurial mindset, and Christian values for productive careers and self-employment.
            </p>
          </Card>

          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lightbulb className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-3">Philosophy</h3>
            <p className="text-muted-foreground leading-relaxed">
              We believe in developing skilled, competent, and morally upright individuals through practical training
              that combines technical excellence with Christian principles and work ethics.
            </p>
          </Card>
        </div>

        {/* About Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6 text-balance">About Bugema University Vocational School</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Bugema University Vocational School is dedicated to providing quality technical and vocational education
              that transforms lives. We offer certificate and diploma programs in technical, business, and non-formal
              courses designed to equip students with marketable skills.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Our state-of-the-art workshops and experienced instructors ensure that every student receives practical,
              industry-relevant training. Whether you're interested in building construction, welding, electrical
              installation, business administration, or hospitality, we provide the skills and knowledge you need to
              succeed in today's competitive job market.
            </p>
            <Button variant="outline" size="lg">
              Read More
            </Button>
          </div>

          <div className="relative aspect-video rounded-lg overflow-hidden shadow-xl">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/uadddadon-M?si=Zcqyw1110DUYEklw"
              title="Bugema University Vocational School Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  )
}
