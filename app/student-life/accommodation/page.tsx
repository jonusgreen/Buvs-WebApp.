import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Home, Wifi, Utensils, Shield, Bed, Users } from "lucide-react"
import Image from "next/image"

export default function AccommodationPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[400px] bg-gradient-to-r from-primary to-primary/80">
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative container mx-auto px-4 h-full flex items-center">
            <div className="text-white max-w-3xl">
              <h1 className="text-5xl font-bold mb-4 text-balance">Student Accommodation</h1>
              <p className="text-xl text-balance">
                Comfortable, secure, and affordable housing options for all students
              </p>
            </div>
          </div>
        </section>

        {/* Overview */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-primary">Your Home Away From Home</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Bugema University Vocational School provides safe, comfortable accommodation options designed to support
                your academic success and personal well-being. Our hostels offer a conducive environment for study and
                rest.
              </p>
            </div>

            <div className="mb-12 max-w-5xl mx-auto">
              <Image
                src="/modern-student-hostel-building-exterior-with-stude.jpg"
                alt="Student accommodation building"
                width={1200}
                height={400}
                className="rounded-lg w-full object-cover"
              />
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              <Card>
                <CardContent className="pt-6">
                  <Shield className="w-12 h-12 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-2">24/7 Security</h3>
                  <p className="text-sm text-muted-foreground">
                    Round-the-clock security personnel and CCTV surveillance for your safety
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <Wifi className="w-12 h-12 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Internet Access</h3>
                  <p className="text-sm text-muted-foreground">
                    Free Wi-Fi available in all hostels for research and communication
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <Utensils className="w-12 h-12 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Dining Facilities</h3>
                  <p className="text-sm text-muted-foreground">
                    On-campus cafeteria with affordable meal plans and variety
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <Bed className="w-12 h-12 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Furnished Rooms</h3>
                  <p className="text-sm text-muted-foreground">
                    All rooms come with beds, study desks, and storage facilities
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <Users className="w-12 h-12 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Community Living</h3>
                  <p className="text-sm text-muted-foreground">
                    Common areas for socializing and building lasting friendships
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <Home className="w-12 h-12 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Hostel Wardens</h3>
                  <p className="text-sm text-muted-foreground">
                    Dedicated wardens to assist with accommodation matters
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Accommodation Options */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12 text-primary">Accommodation Options</h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-2xl mb-4 text-primary">On-Campus Hostels</h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Male Hostels</h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        Separate accommodation blocks for male students with shared and private room options.
                      </p>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• 2-4 students per room</li>
                        <li>• Shared bathroom facilities</li>
                        <li>• Study areas on each floor</li>
                        <li>• Laundry facilities available</li>
                      </ul>
                    </div>
                    <div className="pt-4 border-t">
                      <h4 className="font-semibold mb-2">Female Hostels</h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        Dedicated accommodation for female students with enhanced security measures.
                      </p>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• 2-4 students per room</li>
                        <li>• Shared bathroom facilities</li>
                        <li>• Common rooms for socializing</li>
                        <li>• Female wardens on duty</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-2xl mb-4 text-primary">Off-Campus Housing</h3>
                  <div className="space-y-4">
                    <p className="text-muted-foreground">
                      For students who prefer off-campus living, we provide assistance in finding suitable accommodation
                      near the school.
                    </p>
                    <div>
                      <h4 className="font-semibold mb-2">Housing Assistance</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• List of verified landlords</li>
                        <li>• Guidance on rental agreements</li>
                        <li>• Safety and location advice</li>
                        <li>• Transportation information</li>
                      </ul>
                    </div>
                    <div className="pt-4 border-t">
                      <h4 className="font-semibold mb-2">Typical Costs</h4>
                      <p className="text-sm text-muted-foreground">
                        Off-campus housing ranges from UGX 150,000 to UGX 400,000 per month depending on location and
                        amenities.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="mt-12 max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
              <Image
                src="/clean-student-hostel-room-with-beds-and-study-desk.jpg"
                alt="Student hostel room interior"
                width={600}
                height={300}
                className="rounded-lg w-full object-cover"
              />
              <Image
                src="/student-hostel-common-area-with-students-studying.jpg"
                alt="Hostel common area"
                width={600}
                height={300}
                className="rounded-lg w-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Fees and Application */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-12 text-primary">Accommodation Fees & Application</h2>
              <Card>
                <CardContent className="pt-6">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="font-semibold text-xl mb-4">Hostel Fees (Per Semester)</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center pb-2 border-b">
                          <span className="text-muted-foreground">Shared Room (4 students)</span>
                          <span className="font-semibold">UGX 300,000</span>
                        </div>
                        <div className="flex justify-between items-center pb-2 border-b">
                          <span className="text-muted-foreground">Shared Room (2 students)</span>
                          <span className="font-semibold">UGX 450,000</span>
                        </div>
                        <div className="flex justify-between items-center pb-2 border-b">
                          <span className="text-muted-foreground">Single Room</span>
                          <span className="font-semibold">UGX 600,000</span>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mt-4">
                        * Fees include utilities (water and electricity)
                      </p>
                    </div>
                    <div>
                      <h3 className="font-semibold text-xl mb-4">How to Apply</h3>
                      <ol className="space-y-3 text-muted-foreground">
                        <li className="flex gap-2">
                          <span className="font-semibold text-primary">1.</span>
                          <span>Complete the accommodation application form during registration</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="font-semibold text-primary">2.</span>
                          <span>Pay the accommodation deposit (50% of semester fee)</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="font-semibold text-primary">3.</span>
                          <span>Receive room allocation from the accommodation office</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="font-semibold text-primary">4.</span>
                          <span>Check in with your hostel warden and receive your room key</span>
                        </li>
                      </ol>
                      <div className="mt-6">
                        <Button className="w-full">Apply for Accommodation</Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Rules and Regulations */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-8 text-primary">Hostel Rules & Regulations</h2>
              <Card>
                <CardContent className="pt-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-semibold text-lg mb-3 text-primary">General Rules</h3>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li>• Respect quiet hours (10 PM - 6 AM)</li>
                        <li>• No visitors in rooms after 8 PM</li>
                        <li>• Keep rooms clean and tidy</li>
                        <li>• Report maintenance issues promptly</li>
                        <li>• No smoking or alcohol in hostels</li>
                        <li>• Respect fellow students' privacy</li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-3 text-primary">Safety Guidelines</h3>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li>• Always lock your room when leaving</li>
                        <li>• Do not share room keys</li>
                        <li>• Report suspicious activity immediately</li>
                        <li>• Keep valuables secured</li>
                        <li>• Follow fire safety procedures</li>
                        <li>• Register all visitors at reception</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
