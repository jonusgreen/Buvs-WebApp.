import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Wrench, Zap, Hammer, Cpu, Scissors, Ruler } from "lucide-react"

export function TechnicalCoursesSection() {
  const courses = [
    {
      icon: Hammer,
      title: "Building Construction",
      description: "Learn the fundamentals of construction, masonry, and building techniques.",
      duration: "1 Year Certificate",
    },
    {
      icon: Wrench,
      title: "Welding and Metal Fabrication",
      description: "Master welding techniques and metal fabrication skills for industrial applications.",
      duration: "1 Year Certificate",
    },
    {
      icon: Zap,
      title: "Electrical Installation",
      description: "Gain expertise in electrical wiring, installation, and maintenance.",
      duration: "1 Year Certificate",
    },
    {
      icon: Cpu,
      title: "Electronics Technology",
      description: "Study electronic circuits, repair, and modern electronics systems.",
      duration: "1 Year Certificate",
    },
    {
      icon: Scissors,
      title: "Tailoring and Fashion Design",
      description: "Develop skills in garment making, pattern design, and fashion creation.",
      duration: "1 Year Certificate",
    },
    {
      icon: Ruler,
      title: "Carpentry and Joinery",
      description: "Learn woodworking, furniture making, and joinery techniques.",
      duration: "1 Year Certificate",
    },
  ]

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">Technical Certificate Courses</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Acquire practical skills and hands-on training in our comprehensive technical programs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, index) => {
            const Icon = course.icon
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{course.title}</CardTitle>
                  <CardDescription className="text-sm text-primary font-medium">{course.duration}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{course.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
