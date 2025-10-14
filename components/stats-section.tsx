import { GraduationCap, Users, Building2, BookOpen } from "lucide-react"

const stats = [
  { icon: BookOpen, value: "25+", label: "Vocational Programs" },
  { icon: Users, value: "2000+", label: "Students Trained" },
  { icon: Building2, value: "3", label: "Training Centers" },
  { icon: GraduationCap, value: "50+", label: "Expert Instructors" },
]

export function StatsSection() {
  return (
    <section className="py-16 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div key={index} className="text-center">
                <Icon className="w-12 h-12 mx-auto mb-4 opacity-90" />
                <div className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</div>
                <div className="text-lg opacity-90">{stat.label}</div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
