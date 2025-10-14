import { Card } from "@/components/ui/card"
import Image from "next/image"

const faculties = [
  {
    name: "School of Theology and Religious Studies",
    image: "/theology-students-in-chapel.jpg",
  },
  {
    name: "School of Agricultural and Applied Sciences",
    image: "/agricultural-science-students-in-field.jpg",
  },
  {
    name: "School of Business and Management",
    image: "/modern-classroom-students.png",
  },
  {
    name: "School of Computing and Technology",
    image: "/computer-science-students-with-laptops.jpg",
  },
  {
    name: "School of Education",
    image: "/education-students-teaching.jpg",
  },
  {
    name: "School of Nursing and Health Sciences",
    image: "/nursing-students-in-medical-facility.jpg",
  },
]

export function FacultiesSection() {
  return (
    <section id="faculties" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">FACULTIES</h2>
          <div className="w-24 h-1 bg-primary mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {faculties.map((faculty, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow group cursor-pointer">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={faculty.image || "/placeholder.svg"}
                  alt={faculty.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-center group-hover:text-primary transition-colors">
                  {faculty.name}
                </h3>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
