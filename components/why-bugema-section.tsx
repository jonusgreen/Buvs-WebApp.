import { Card } from "@/components/ui/card"
import { Award, Users, Wrench, Briefcase, Church, FileCheck } from "lucide-react"

const reasons = [
  {
    icon: Wrench,
    title: "Practical Skills Training",
    description:
      "Our programs focus on hands-on, practical training in fully equipped workshops and labs. Students gain real-world experience working with industry-standard tools and equipment, ensuring they're job-ready upon graduation.",
  },
  {
    icon: Users,
    title: "Experienced Instructors",
    description:
      "Learn from skilled professionals with years of industry experience. Our instructors bring practical knowledge from the field, providing insights and techniques that go beyond textbook learning to prepare you for actual workplace challenges.",
  },
  {
    icon: Briefcase,
    title: "Job Placement Support",
    description:
      "We maintain strong partnerships with local industries and businesses. Our career services team helps connect graduates with employment opportunities and provides guidance for those interested in starting their own businesses.",
  },
  {
    icon: Award,
    title: "Recognized Certifications",
    description:
      "Our certificate and diploma programs are nationally recognized and meet industry standards. Graduates receive credentials that are valued by employers across Uganda and the region, opening doors to career opportunities.",
  },
  {
    icon: Church,
    title: "Character Development",
    description:
      "Beyond technical skills, we emphasize character building and Christian values. Our holistic approach develops students who are not only skilled workers but also responsible, ethical, and community-minded individuals.",
  },
  {
    icon: FileCheck,
    title: "Flexible Learning Options",
    description:
      "We offer flexible schedules to accommodate working students and those with family responsibilities. Choose from full-time, part-time, and evening programs designed to fit your lifestyle while you gain valuable skills.",
  },
]

export function WhyBugemaSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Why Choose Bugema Vocational School?</h2>
          <div className="w-24 h-1 bg-primary mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon
            return (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">{reason.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{reason.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
