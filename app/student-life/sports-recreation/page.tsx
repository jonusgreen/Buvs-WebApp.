import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Trophy, Heart, Users, Calendar } from "lucide-react"
import Image from "next/image"

export default function SportsRecreationPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[400px] bg-gradient-to-r from-primary to-primary/80">
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative container mx-auto px-4 h-full flex items-center">
            <div className="text-white max-w-3xl">
              <h1 className="text-5xl font-bold mb-4 text-balance">Sports & Recreation</h1>
              <p className="text-xl text-balance">
                Stay active, healthy, and connected through sports and recreational activities
              </p>
            </div>
          </div>
        </section>

        {/* Overview */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-primary">Balance Skills with Fitness</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                At Bugema Vocational School, we believe in developing the whole person. Our sports and recreation
                programs help students maintain physical fitness, develop teamwork skills, and relieve stress while
                building lasting friendships.
              </p>
            </div>

            <div className="mb-12 max-w-5xl mx-auto">
              <Image
                src="/students-playing-football-soccer-on-school-sports-.jpg"
                alt="Students playing sports"
                width={1200}
                height={400}
                className="rounded-lg w-full object-cover"
              />
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              <Card>
                <CardContent className="pt-6">
                  <Trophy className="w-12 h-12 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Competitive Sports</h3>
                  <p className="text-sm text-muted-foreground">
                    Inter-school competitions and tournaments throughout the year
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <Heart className="w-12 h-12 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Fitness & Wellness</h3>
                  <p className="text-sm text-muted-foreground">
                    Gym facilities and fitness programs for all skill levels
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <Users className="w-12 h-12 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Team Building</h3>
                  <p className="text-sm text-muted-foreground">
                    Develop leadership and collaboration through team sports
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <Calendar className="w-12 h-12 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Regular Events</h3>
                  <p className="text-sm text-muted-foreground">Sports days, tournaments, and recreational activities</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Sports Offered */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12 text-primary">Sports & Activities</h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-xl mb-4 text-primary">Team Sports</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">⚽</span>
                      <div>
                        <div className="font-semibold text-foreground">Football (Soccer)</div>
                        <p className="text-sm">Men's and women's teams, weekly training sessions</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">🏀</span>
                      <div>
                        <div className="font-semibold text-foreground">Basketball</div>
                        <p className="text-sm">Indoor court, competitive league participation</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">🏐</span>
                      <div>
                        <div className="font-semibold text-foreground">Volleyball</div>
                        <p className="text-sm">Beach and indoor volleyball courts available</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">🏏</span>
                      <div>
                        <div className="font-semibold text-foreground">Netball</div>
                        <p className="text-sm">Popular among female students, regular matches</p>
                      </div>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-xl mb-4 text-primary">Individual Sports</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">🏃</span>
                      <div>
                        <div className="font-semibold text-foreground">Athletics</div>
                        <p className="text-sm">Track and field events, cross-country running</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">🏓</span>
                      <div>
                        <div className="font-semibold text-foreground">Table Tennis</div>
                        <p className="text-sm">Indoor tables, tournaments and casual play</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">🏸</span>
                      <div>
                        <div className="font-semibold text-foreground">Badminton</div>
                        <p className="text-sm">Indoor courts, equipment provided</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">♟️</span>
                      <div>
                        <div className="font-semibold text-foreground">Chess</div>
                        <p className="text-sm">Chess club meets weekly, inter-school competitions</p>
                      </div>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-xl mb-4 text-primary">Fitness & Recreation</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">💪</span>
                      <div>
                        <div className="font-semibold text-foreground">Gymnasium</div>
                        <p className="text-sm">Modern equipment, personal training available</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">🧘</span>
                      <div>
                        <div className="font-semibold text-foreground">Yoga & Aerobics</div>
                        <p className="text-sm">Group classes, stress relief and flexibility</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">🎯</span>
                      <div>
                        <div className="font-semibold text-foreground">Recreation Games</div>
                        <p className="text-sm">Board games, pool table, darts</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">🎵</span>
                      <div>
                        <div className="font-semibold text-foreground">Dance & Zumba</div>
                        <p className="text-sm">Fun fitness classes, cultural dance groups</p>
                      </div>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <div className="mt-12 max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
              <Image
                src="/students-playing-basketball-on-outdoor-court.jpg"
                alt="Basketball game"
                width={400}
                height={300}
                className="rounded-lg w-full object-cover"
              />
              <Image
                src="/students-in-gymnasium-working-out-with-fitness-equ.jpg"
                alt="Gymnasium fitness"
                width={400}
                height={300}
                className="rounded-lg w-full object-cover"
              />
              <Image
                src="/students-playing-volleyball-on-outdoor-court.jpg"
                alt="Volleyball match"
                width={400}
                height={300}
                className="rounded-lg w-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Facilities */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12 text-primary">Sports Facilities</h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-xl mb-4">Outdoor Facilities</h3>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>Full-size football pitch with proper markings</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>Basketball court with night lighting</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>Volleyball courts (indoor and outdoor)</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>400m running track</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>Outdoor recreation areas</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-xl mb-4">Indoor Facilities</h3>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>Multi-purpose sports hall</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>Fully equipped gymnasium</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>Table tennis and badminton area</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>Changing rooms and showers</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>Sports equipment storage</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Schedule and Events */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-12 text-primary">Sports Schedule & Events</h2>
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-semibold text-lg mb-3 text-primary">Weekly Schedule</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between items-center py-2 border-b">
                          <span className="font-medium">Monday - Friday</span>
                          <span className="text-muted-foreground">4:00 PM - 7:00 PM (Training Sessions)</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b">
                          <span className="font-medium">Wednesday</span>
                          <span className="text-muted-foreground">5:00 PM - 6:00 PM (Fitness Classes)</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b">
                          <span className="font-medium">Saturday</span>
                          <span className="text-muted-foreground">9:00 AM - 5:00 PM (Matches & Tournaments)</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b">
                          <span className="font-medium">Sunday</span>
                          <span className="text-muted-foreground">2:00 PM - 6:00 PM (Recreational Activities)</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4">
                      <h3 className="font-semibold text-lg mb-3 text-primary">Annual Events</h3>
                      <ul className="space-y-2 text-muted-foreground">
                        <li className="flex gap-2">
                          <span className="text-primary">•</span>
                          <span>
                            <strong>Sports Week</strong> - Annual inter-department sports competition (Term 2)
                          </span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-primary">•</span>
                          <span>
                            <strong>Inter-School Tournament</strong> - Compete with other vocational schools (Term 3)
                          </span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-primary">•</span>
                          <span>
                            <strong>Fun Run</strong> - 5km charity run open to all students (Every semester)
                          </span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-primary">•</span>
                          <span>
                            <strong>Fitness Challenge</strong> - Monthly fitness competitions with prizes
                          </span>
                        </li>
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
