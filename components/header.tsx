"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, ChevronDown, ChevronRight, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [activeNestedDropdown, setActiveNestedDropdown] = useState<string | null>(null)

  return (
    <header className="sticky top-0 z-50 bg-background border-b">
      {/* Top Bar */}
      <div className="bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-4 py-2">
          <div className="flex flex-wrap items-center justify-between text-sm">
            <div className="flex items-center gap-4">
              <span>
                <Mail className="mr-2 h-4 w-4 inline-block" />
                info@buvs.ac.ug
              </span>
             
              <span>📞 +256 772 411 943</span>
            </div>
            <div className="flex items-center gap-2">
              <Link href="#" className="hover:underline">
                Student Portal
              </Link>
              <span>|</span>
              <Link href="#" className="hover:underline">
                Staff Portal
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-3 gap-6">
          {/* Logo Section - Left */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0">
            <Image
              src="/bugema-logo.png"
              alt="Bugema University Vocational School"
              width={70}
              height={70}
              className="object-contain"
            />
            <div className="hidden lg:flex items-center gap-3">
              <div className="text-2xl text-muted-foreground">|</div>
              <div className="flex flex-col items-center">
                <div className="font-bold text-base text-foreground whitespace-nowrap">
                  Bugema University Vocational School
                </div>
                <div className="text-sm font-semibold text-red-600 whitespace-nowrap">Skills For Life</div>
              </div>
            </div>
          </Link>

          {/* Navigation - Extended from logo with reduced gap */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-6 flex-1 justify-center">
            <Link
              href="/"
              className="text-foreground hover:text-primary font-medium transition-colors whitespace-nowrap"
            >
              Home
            </Link>

            <div
              className="relative group"
              onMouseEnter={() => setActiveDropdown("courses")}
              onMouseLeave={() => {
                setActiveDropdown(null)
                setActiveNestedDropdown(null)
              }}
            >
              <button className="flex items-center gap-1 text-foreground hover:text-primary font-medium transition-colors whitespace-nowrap">
                Courses <ChevronDown className="w-4 h-4" />
              </button>
              {activeDropdown === "courses" && (
                <div className="absolute top-full left-0 mt-2 w-72 bg-card border rounded-lg shadow-xl py-3">
                  {/* Technical Courses with nested dropdown */}
                  <div
                    className="relative"
                    onMouseEnter={() => setActiveNestedDropdown("technical")}
                    onMouseLeave={() => setActiveNestedDropdown(null)}
                  >
                    <button className="w-full flex items-center justify-between px-4 py-2.5 text-sm font-semibold text-primary hover:bg-accent transition-colors">
                      <span className="flex items-center gap-2">Technical Courses</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>

                    {activeNestedDropdown === "technical" && (
                      <div className="absolute left-full top-0 ml-1 w-[600px] bg-card border rounded-lg shadow-xl p-4">
                        <div className="grid grid-cols-2 gap-6">
                          {/* Certificate Section - Left Column */}
                          <div>
                            <div className="font-semibold text-sm uppercase tracking-wide text-primary mb-3 pb-2 border-b">
                              Certificate Programs
                            </div>
                            <div className="space-y-1">
                              <Link
                                href="#"
                                className="block px-3 py-2 text-sm hover:bg-accent rounded-md transition-colors"
                              >
                                Certificate in Building Construction
                              </Link>
                              <Link
                                href="#"
                                className="block px-3 py-2 text-sm hover:bg-accent rounded-md transition-colors"
                              >
                                Certificate in Welding and Metal Fabrication
                              </Link>
                              <Link
                                href="#"
                                className="block px-3 py-2 text-sm hover:bg-accent rounded-md transition-colors"
                              >
                                Certificate in Electrical Installation
                              </Link>
                              <Link
                                href="#"
                                className="block px-3 py-2 text-sm hover:bg-accent rounded-md transition-colors"
                              >
                                Certificate in Electronics Technology
                              </Link>
                              <Link
                                href="#"
                                className="block px-3 py-2 text-sm hover:bg-accent rounded-md transition-colors"
                              >
                                Certificate in Tailoring and Fashion Design
                              </Link>
                              <Link
                                href="#"
                                className="block px-3 py-2 text-sm hover:bg-accent rounded-md transition-colors"
                              >
                                Certificate in Carpentry and Joinery
                              </Link>
                            </div>
                          </div>

                          {/* Diploma Section - Right Column */}
                          <div>
                            <div className="font-semibold text-sm uppercase tracking-wide text-primary mb-3 pb-2 border-b">
                              Diploma Programs
                            </div>
                            <div className="space-y-1">
                              <Link
                                href="#"
                                className="block px-3 py-2 text-sm hover:bg-accent rounded-md transition-colors"
                              >
                                Diploma in Building Construction
                              </Link>
                              <Link
                                href="#"
                                className="block px-3 py-2 text-sm hover:bg-accent rounded-md transition-colors"
                              >
                                Diploma in Electrical Engineering
                              </Link>
                              <Link
                                href="#"
                                className="block px-3 py-2 text-sm hover:bg-accent rounded-md transition-colors"
                              >
                                Diploma in Mechanical Engineering
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="border-t my-2"></div>

                  {/* Business Courses with nested dropdown */}
                  <div
                    className="relative"
                    onMouseEnter={() => setActiveNestedDropdown("business")}
                    onMouseLeave={() => setActiveNestedDropdown(null)}
                  >
                    <button className="w-full flex items-center justify-between px-4 py-2.5 text-sm font-semibold text-primary hover:bg-accent transition-colors">
                      <span className="flex items-center gap-2">Business Courses</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>

                    {activeNestedDropdown === "business" && (
                      <div className="absolute left-full top-0 ml-1 w-[650px] bg-card border rounded-lg shadow-xl p-4">
                        <div className="grid grid-cols-2 gap-6">
                          {/* Certificate Section - Left Column */}
                          <div>
                            <div className="font-semibold text-sm uppercase tracking-wide text-primary mb-3 pb-2 border-b">
                              Certificate Programs
                            </div>
                            <div className="space-y-1">
                              <Link
                                href="#"
                                className="block px-3 py-2 text-sm hover:bg-accent rounded-md transition-colors"
                              >
                                Certificate in Hotel and Institutional Catering
                              </Link>
                              <Link
                                href="#"
                                className="block px-3 py-2 text-sm hover:bg-accent rounded-md transition-colors"
                              >
                                Certificate in Information and Communication Technology
                              </Link>
                              <Link
                                href="#"
                                className="block px-3 py-2 text-sm hover:bg-accent rounded-md transition-colors"
                              >
                                Certificate in Hairdressing and Cosmetology
                              </Link>
                              <Link
                                href="#"
                                className="block px-3 py-2 text-sm hover:bg-accent rounded-md transition-colors"
                              >
                                Certificate in Beauty Therapy
                              </Link>
                              <Link
                                href="#"
                                className="block px-3 py-2 text-sm hover:bg-accent rounded-md transition-colors"
                              >
                                Certificate in Counseling and Guidance
                              </Link>
                            </div>
                          </div>

                          {/* Diploma Section - Right Column */}
                          <div>
                            <div className="font-semibold text-sm uppercase tracking-wide text-primary mb-3 pb-2 border-b">
                              Diploma Programs
                            </div>
                            <div className="space-y-1">
                              <Link
                                href="#"
                                className="block px-3 py-2 text-sm hover:bg-accent rounded-md transition-colors"
                              >
                                Diploma in Business Administration/Accountancy
                              </Link>
                              <Link
                                href="#"
                                className="block px-3 py-2 text-sm hover:bg-accent rounded-md transition-colors"
                              >
                                Diploma in Office Administration/Secretarial
                              </Link>
                              <Link
                                href="#"
                                className="block px-3 py-2 text-sm hover:bg-accent rounded-md transition-colors"
                              >
                                Diploma in Purchasing and Stores Management
                              </Link>
                              <Link
                                href="#"
                                className="block px-3 py-2 text-sm hover:bg-accent rounded-md transition-colors"
                              >
                                Diploma in Business Management
                              </Link>
                              <Link
                                href="#"
                                className="block px-3 py-2 text-sm hover:bg-accent rounded-md transition-colors"
                              >
                                Diploma in Marketing
                              </Link>
                              <Link
                                href="#"
                                className="block px-3 py-2 text-sm hover:bg-accent rounded-md transition-colors"
                              >
                                Diploma in Cosmetology
                              </Link>
                              <Link
                                href="#"
                                className="block px-3 py-2 text-sm hover:bg-accent rounded-md transition-colors"
                              >
                                Diploma in Hotel and Institutional Catering
                              </Link>
                              <Link
                                href="#"
                                className="block px-3 py-2 text-sm hover:bg-accent rounded-md transition-colors"
                              >
                                Diploma in Information and Communication
                              </Link>
                              <Link
                                href="#"
                                className="block px-3 py-2 text-sm hover:bg-accent rounded-md transition-colors"
                              >
                                Diploma in Hairdressing
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <Link
                    href="#"
                    className="block px-4 py-2.5 text-sm font-semibold text-primary hover:bg-accent transition-colors"
                  >
                    Non-formal Courses
                  </Link>
                </div>
              )}
            </div>

            <div
              className="relative group"
              onMouseEnter={() => setActiveDropdown("student-life")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 text-foreground hover:text-primary font-medium transition-colors whitespace-nowrap">
                Student Life <ChevronDown className="w-4 h-4" />
              </button>
              {activeDropdown === "student-life" && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-card border rounded-lg shadow-xl py-3">
                  <Link
                    href="/student-life/campus-life"
                    className="block px-4 py-2.5 text-sm hover:bg-accent transition-colors rounded-md mx-2"
                  >
                    Campus Life
                  </Link>
                  <Link
                    href="/student-life/accommodation"
                    className="block px-4 py-2.5 text-sm hover:bg-accent transition-colors rounded-md mx-2"
                  >
                    Accommodation
                  </Link>
                  <Link
                    href="/student-life/sports-recreation"
                    className="block px-4 py-2.5 text-sm hover:bg-accent transition-colors rounded-md mx-2"
                  >
                    Sports & Recreation
                  </Link>
                  <Link
                    href="/student-life/student-clubs"
                    className="block px-4 py-2.5 text-sm hover:bg-accent transition-colors rounded-md mx-2"
                  >
                    Student Clubs
                  </Link>
                  <Link
                    href="/student-life/gallery"
                    className="block px-4 py-2.5 text-sm font-semibold text-primary hover:bg-accent transition-colors"
                  >
                    Gallery
                  </Link>
                </div>
              )}
            </div>

            <div
              className="relative group"
              onMouseEnter={() => setActiveDropdown("campuses")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 text-foreground hover:text-primary font-medium transition-colors whitespace-nowrap">
                Campuses <ChevronDown className="w-4 h-4" />
              </button>
              {activeDropdown === "campuses" && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-card border rounded-lg shadow-xl py-3">
                  <Link
                    href="#"
                    className="block px-4 py-2.5 text-sm hover:bg-accent transition-colors rounded-md mx-2"
                  >
                    Main Campus
                  </Link>
                  <Link
                    href="#"
                    className="block px-4 py-2.5 text-sm hover:bg-accent transition-colors rounded-md mx-2"
                  >
                    Kampala Campus
                  </Link>
                  <Link
                    href="#"
                    className="block px-4 py-2.5 text-sm hover:bg-accent transition-colors rounded-md mx-2"
                  >
                    Jinja Campus
                  </Link>
                </div>
              )}
            </div>

            <div
              className="relative group"
              onMouseEnter={() => setActiveDropdown("contact")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 text-foreground hover:text-primary font-medium transition-colors whitespace-nowrap">
                Contact Us <ChevronDown className="w-4 h-4" />
              </button>
              {activeDropdown === "contact" && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-card border rounded-lg shadow-xl py-3">
                  <Link
                    href="#"
                    className="block px-4 py-2.5 text-sm hover:bg-accent transition-colors rounded-md mx-2"
                  >
                    General Inquiries
                  </Link>
                  <Link
                    href="#"
                    className="block px-4 py-2.5 text-sm hover:bg-accent transition-colors rounded-md mx-2"
                  >
                    Admissions Office
                  </Link>
                  <Link
                    href="#"
                    className="block px-4 py-2.5 text-sm hover:bg-accent transition-colors rounded-md mx-2"
                  >
                    Location & Directions
                  </Link>
                </div>
              )}
            </div>
          </nav>

          {/* CTA Button - Right */}
          <div className="hidden lg:block flex-shrink-0">
            <Button size="lg" className="font-semibold whitespace-nowrap" asChild>
              <Link href="/apply">APPLY NOW</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="lg:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav className="lg:hidden pb-4 space-y-2">
            <Link href="/" className="block py-2 text-foreground hover:text-primary font-medium">
              Home
            </Link>
            <div className="space-y-1">
              <div className="font-semibold text-sm text-foreground py-2">Courses</div>
              <div className="ml-4 space-y-1">
                <div className="text-xs font-semibold text-primary">Technical Courses →</div>
                <div className="ml-2 space-y-1 text-sm">
                  <div className="text-xs text-muted-foreground font-semibold mt-2">Certificate Programs</div>
                  <Link href="#" className="block py-1 hover:text-primary">
                    Certificate in Building Construction
                  </Link>
                  <Link href="#" className="block py-1 hover:text-primary">
                    Certificate in Welding and Metal Fabrication
                  </Link>
                  <Link href="#" className="block py-1 hover:text-primary">
                    Certificate in Electrical Installation
                  </Link>
                  <Link href="#" className="block py-1 hover:text-primary">
                    Certificate in Electronics Technology
                  </Link>
                  <Link href="#" className="block py-1 hover:text-primary">
                    Certificate in Tailoring and Fashion Design
                  </Link>
                  <Link href="#" className="block py-1 hover:text-primary">
                    Certificate in Carpentry and Joinery
                  </Link>
                  <div className="text-xs text-muted-foreground font-semibold mt-2">Diploma Programs</div>
                  <Link href="#" className="block py-1 hover:text-primary">
                    Diploma in Building Construction
                  </Link>
                  <Link href="#" className="block py-1 hover:text-primary">
                    Diploma in Electrical Engineering
                  </Link>
                  <Link href="#" className="block py-1 hover:text-primary">
                    Diploma in Mechanical Engineering
                  </Link>
                </div>
                <div className="text-xs font-semibold text-primary mt-2">Business Courses →</div>
                <div className="ml-2 space-y-1 text-sm">
                  <div className="text-xs text-muted-foreground font-semibold mt-2">Certificate Programs</div>
                  <Link href="#" className="block py-1 hover:text-primary">
                    Certificate in Hotel and Institutional Catering
                  </Link>
                  <Link href="#" className="block py-1 hover:text-primary">
                    Certificate in Information and Communication Technology
                  </Link>
                  <Link href="#" className="block py-1 hover:text-primary">
                    Certificate in Hairdressing and Cosmetology
                  </Link>
                  <Link href="#" className="block py-1 hover:text-primary">
                    Certificate in Beauty Therapy
                  </Link>
                  <Link href="#" className="block py-1 hover:text-primary">
                    Certificate in Counseling and Guidance
                  </Link>
                  <div className="text-xs text-muted-foreground font-semibold mt-2">Diploma Programs</div>
                  <Link href="#" className="block py-1 hover:text-primary">
                    Diploma in Business Administration/Accountancy
                  </Link>
                  <Link href="#" className="block py-1 hover:text-primary">
                    Diploma in Office Administration/Secretarial
                  </Link>
                  <Link href="#" className="block py-1 hover:text-primary">
                    Diploma in Purchasing and Stores Management
                  </Link>
                  <Link href="#" className="block py-1 hover:text-primary">
                    Diploma in Business Management
                  </Link>
                  <Link href="#" className="block py-1 hover:text-primary">
                    Diploma in Marketing
                  </Link>
                  <Link href="#" className="block py-1 hover:text-primary">
                    Diploma in Cosmetology
                  </Link>
                  <Link href="#" className="block py-1 hover:text-primary">
                    Diploma in Hotel and Institutional Catering
                  </Link>
                  <Link href="#" className="block py-1 hover:text-primary">
                    Diploma in Information and Communication
                  </Link>
                  <Link href="#" className="block py-1 hover:text-primary">
                    Diploma in Hairdressing
                  </Link>
                </div>
                <Link href="#" className="block py-1 text-sm text-primary">
                  Non-formal Courses
                </Link>
              </div>
            </div>
            <div className="space-y-1">
              <div className="font-semibold text-sm text-foreground py-2">Student Life</div>
              <div className="ml-4 space-y-1 text-sm">
                <Link href="/student-life/campus-life" className="block py-1 hover:text-primary">
                  Campus Life
                </Link>
                <Link href="/student-life/accommodation" className="block py-1 hover:text-primary">
                  Accommodation
                </Link>
                <Link href="/student-life/sports-recreation" className="block py-1 hover:text-primary">
                  Sports & Recreation
                </Link>
                <Link href="/student-life/student-clubs" className="block py-1 hover:text-primary">
                  Student Clubs
                </Link>
                <Link href="/student-life/gallery" className="block py-1 hover:text-primary">
                  Gallery
                </Link>
              </div>
            </div>
            <div className="space-y-1">
              <div className="font-semibold text-sm text-foreground py-2">Campuses</div>
              <div className="ml-4 space-y-1 text-sm">
                <Link href="#" className="block py-1 hover:text-primary">
                  Main Campus
                </Link>
                <Link href="#" className="block py-1 hover:text-primary">
                  Kampala Campus
                </Link>
                <Link href="#" className="block py-1 hover:text-primary">
                  Jinja Campus
                </Link>
              </div>
            </div>
            <div className="space-y-1">
              <div className="font-semibold text-sm text-foreground py-2">Contact Us</div>
              <div className="ml-4 space-y-1 text-sm">
                <Link href="#" className="block py-1 hover:text-primary">
                  General Inquiries
                </Link>
                <Link href="#" className="block py-1 hover:text-primary">
                  Admissions Office
                </Link>
                <Link href="#" className="block py-1 hover:text-primary">
                  Location & Directions
                </Link>
              </div>
            </div>
            <Button className="w-full mt-2" asChild>
              <Link href="/apply">APPLY NOW</Link>
            </Button>
          </nav>
        )}
      </div>
    </header>
  )
}
