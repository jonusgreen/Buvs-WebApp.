import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, Music, BookOpen, Lightbulb, Heart, Globe } from "lucide-react"
import Image from "next/image"

export default function StudentClubsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[400px] bg-gradient-to-r from-primary to-primary/80">
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative container mx-auto px-4 h-full flex items-center">
            <div className="text-white max-w-3xl">
              <h1 className="text-5xl font-bold mb-4 text-balance">Student Clubs & Organizations</h1>
              <p className="text-xl text-balance">
                Discover your passions, develop new skills, and build lasting connections
              </p>
            </div>
          </div>
        </section>

        {/* Overview */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-primary">Get Involved, Make a Difference</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Student clubs at Bugema Vocational School provide opportunities to explore interests beyond the
                classroom, develop leadership skills, and connect with like-minded peers. Whether you're interested in
                arts, technology, community service, or entrepreneurship, there's a club for you.
              </p>
            </div>

            <div className="mb-12 max-w-5xl mx-auto">
              <Image
                src="/diverse-group-of-students-in-club-meeting-discussi.jpg"
                alt="Students in club meeting"
                width={1200}
                height={400}
                className="rounded-lg w-full object-cover"
              />
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              <Card>
                <CardContent className="pt-6">
                  <Users className="w-12 h-12 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Leadership Development</h3>
                  <p className="text-sm text-muted-foreground">
                    Build leadership and organizational skills through club activities
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <Lightbulb className="w-12 h-12 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Skill Enhancement</h3>
                  <p className="text-sm text-muted-foreground">Learn new skills and enhance your technical abilities</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <Heart className="w-12 h-12 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Community Service</h3>
                  <p className="text-sm text-muted-foreground">
                    Give back to the community through volunteer activities
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <Globe className="w-12 h-12 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Networking</h3>
                  <p className="text-sm text-muted-foreground">
                    Connect with students, alumni, and industry professionals
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <Music className="w-12 h-12 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Creative Expression</h3>
                  <p className="text-sm text-muted-foreground">
                    Express yourself through arts, music, and cultural activities
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <BookOpen className="w-12 h-12 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Academic Support</h3>
                  <p className="text-sm text-muted-foreground">Study groups and peer tutoring to enhance learning</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Active Clubs */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12 text-primary">Active Student Clubs</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-lg mb-2 text-primary">Technical Skills Club</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Advanced workshops in welding, electrical work, and construction techniques. Members work on
                    real-world projects and compete in skills competitions.
                  </p>
                  <div className="text-xs text-muted-foreground">
                    <div>
                      <strong>Meets:</strong> Every Thursday, 5:00 PM
                    </div>
                    <div>
                      <strong>Contact:</strong> technicalclub@buvs.ac.ug
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-lg mb-2 text-primary">Entrepreneurship Club</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Learn business skills, develop business plans, and connect with local entrepreneurs. Members start
                    small businesses and participate in pitch competitions.
                  </p>
                  <div className="text-xs text-muted-foreground">
                    <div>
                      <strong>Meets:</strong> Every Tuesday, 4:30 PM
                    </div>
                    <div>
                      <strong>Contact:</strong> entrepreneurs@buvs.ac.ug
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-lg mb-2 text-primary">ICT & Innovation Club</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Explore technology, coding, web design, and digital marketing. Members work on tech projects and
                    learn about emerging technologies.
                  </p>
                  <div className="text-xs text-muted-foreground">
                    <div>
                      <strong>Meets:</strong> Every Wednesday, 5:00 PM
                    </div>
                    <div>
                      <strong>Contact:</strong> ictclub@buvs.ac.ug
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-lg mb-2 text-primary">Fashion & Design Club</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    For students passionate about fashion, tailoring, and design. Organize fashion shows, learn new
                    techniques, and showcase student creations.
                  </p>
                  <div className="text-xs text-muted-foreground">
                    <div>
                      <strong>Meets:</strong> Every Friday, 4:00 PM
                    </div>
                    <div>
                      <strong>Contact:</strong> fashionclub@buvs.ac.ug
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-lg mb-2 text-primary">Community Service Club</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Organize outreach programs, volunteer activities, and community development projects. Make a
                    positive impact in local communities.
                  </p>
                  <div className="text-xs text-muted-foreground">
                    <div>
                      <strong>Meets:</strong> Every Saturday, 9:00 AM
                    </div>
                    <div>
                      <strong>Contact:</strong> service@buvs.ac.ug
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-lg mb-2 text-primary">Music & Drama Club</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Express creativity through music, dance, and theater. Perform at school events and participate in
                    inter-school competitions.
                  </p>
                  <div className="text-xs text-muted-foreground">
                    <div>
                      <strong>Meets:</strong> Every Monday & Thursday, 5:30 PM
                    </div>
                    <div>
                      <strong>Contact:</strong> musicdrama@buvs.ac.ug
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-lg mb-2 text-primary">Debate & Public Speaking</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Develop communication and critical thinking skills through debates, presentations, and public
                    speaking competitions.
                  </p>
                  <div className="text-xs text-muted-foreground">
                    <div>
                      <strong>Meets:</strong> Every Wednesday, 4:00 PM
                    </div>
                    <div>
                      <strong>Contact:</strong> debate@buvs.ac.ug
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-lg mb-2 text-primary">Environmental Club</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Promote environmental awareness and sustainability. Organize tree planting, recycling programs, and
                    environmental education campaigns.
                  </p>
                  <div className="text-xs text-muted-foreground">
                    <div>
                      <strong>Meets:</strong> Every Friday, 3:30 PM
                    </div>
                    <div>
                      <strong>Contact:</strong> greenclub@buvs.ac.ug
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-lg mb-2 text-primary">Photography & Media Club</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Learn photography, videography, and media production. Document school events and create content for
                    the school's social media.
                  </p>
                  <div className="text-xs text-muted-foreground">
                    <div>
                      <strong>Meets:</strong> Every Tuesday, 5:00 PM
                    </div>
                    <div>
                      <strong>Contact:</strong> media@buvs.ac.ug
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-lg mb-2 text-primary">Peer Counseling Club</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Trained peer counselors provide support to fellow students. Organize mental health awareness
                    campaigns and wellness activities.
                  </p>
                  <div className="text-xs text-muted-foreground">
                    <div>
                      <strong>Meets:</strong> Every Monday, 4:00 PM
                    </div>
                    <div>
                      <strong>Contact:</strong> counseling@buvs.ac.ug
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-lg mb-2 text-primary">Christian Fellowship</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Spiritual growth through Bible study, prayer meetings, and worship. Organize outreach programs and
                    fellowship activities.
                  </p>
                  <div className="text-xs text-muted-foreground">
                    <div>
                      <strong>Meets:</strong> Every Sunday, 10:00 AM
                    </div>
                    <div>
                      <strong>Contact:</strong> fellowship@buvs.ac.ug
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-lg mb-2 text-primary">Career Development Club</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Prepare for the job market through CV writing workshops, interview practice, and networking events
                    with industry professionals.
                  </p>
                  <div className="text-xs text-muted-foreground">
                    <div>
                      <strong>Meets:</strong> Every Thursday, 4:30 PM
                    </div>
                    <div>
                      <strong>Contact:</strong> careers@buvs.ac.ug
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="mt-12 max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
              <Image
                src="/students-in-music-club-performing-with-instruments.jpg"
                alt="Music club performance"
                width={400}
                height={300}
                className="rounded-lg w-full object-cover"
              />
              <Image
                src="/students-in-technical-workshop-working-on-project-.jpg"
                alt="Technical club workshop"
                width={400}
                height={300}
                className="rounded-lg w-full object-cover"
              />
              <Image
                src="/students-doing-community-service-volunteering-acti.jpg"
                alt="Community service club"
                width={400}
                height={300}
                className="rounded-lg w-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* How to Join */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-12 text-primary">How to Join a Club</h2>
              <Card>
                <CardContent className="pt-6">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="font-semibold text-xl mb-4">Joining Process</h3>
                      <ol className="space-y-3 text-muted-foreground">
                        <li className="flex gap-3">
                          <span className="font-semibold text-primary">1.</span>
                          <span>Attend the club's meeting or contact the club leader</span>
                        </li>
                        <li className="flex gap-3">
                          <span className="font-semibold text-primary">2.</span>
                          <span>Fill out a membership form (available at Student Affairs Office)</span>
                        </li>
                        <li className="flex gap-3">
                          <span className="font-semibold text-primary">3.</span>
                          <span>Pay the club membership fee (if applicable, usually UGX 10,000-20,000)</span>
                        </li>
                        <li className="flex gap-3">
                          <span className="font-semibold text-primary">4.</span>
                          <span>Participate actively in club meetings and activities</span>
                        </li>
                      </ol>
                      <div className="mt-6">
                        <Button className="w-full">View All Clubs</Button>
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-xl mb-4">Start Your Own Club</h3>
                      <p className="text-muted-foreground mb-4">
                        Have an idea for a new club? We encourage student initiative! Here's how to start:
                      </p>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li className="flex gap-2">
                          <span className="text-primary">•</span>
                          <span>Gather at least 10 interested students</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-primary">•</span>
                          <span>Develop a club constitution and objectives</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-primary">•</span>
                          <span>Find a faculty advisor</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-primary">•</span>
                          <span>Submit proposal to Student Affairs Office</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-primary">•</span>
                          <span>Await approval from the administration</span>
                        </li>
                      </ul>
                      <div className="mt-6">
                        <Button variant="outline" className="w-full bg-transparent">
                          Download Club Proposal Form
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-8 text-primary">Benefits of Club Membership</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardContent className="pt-6">
                    <h3 className="font-semibold text-lg mb-3 text-primary">Personal Development</h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• Develop leadership and teamwork skills</li>
                      <li>• Build confidence through public activities</li>
                      <li>• Learn time management and organization</li>
                      <li>• Discover and develop new talents</li>
                      <li>• Enhance your resume and career prospects</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <h3 className="font-semibold text-lg mb-3 text-primary">Social Benefits</h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• Make friends with similar interests</li>
                      <li>• Network with students from different programs</li>
                      <li>• Connect with alumni and professionals</li>
                      <li>• Participate in inter-school events</li>
                      <li>• Create lasting memories and experiences</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
