import Link from "next/link"
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-bold mb-4">Bugema University Vocational School</h3>
            <p className="text-sm leading-relaxed mb-4 opacity-90">
              Skills For Life. Providing quality vocational and technical education that empowers students with
              practical skills for successful careers and entrepreneurship.
            </p>
            <div className="flex gap-3">
              <Link
                href="#"
                className="w-9 h-9 bg-primary/10 hover:bg-primary/20 rounded-full flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </Link>
              <Link
                href="#"
                className="w-9 h-9 bg-primary/10 hover:bg-primary/20 rounded-full flex items-center justify-center transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </Link>
              <Link
                href="#"
                className="w-9 h-9 bg-primary/10 hover:bg-primary/20 rounded-full flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </Link>
              <Link
                href="#"
                className="w-9 h-9 bg-primary/10 hover:bg-primary/20 rounded-full flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Admissions
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Courses
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Student Life
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Campuses
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Workshops & Labs
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-bold mb-4">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Student Portal
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Apply Online
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Alumni
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  News & Events
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Career Services
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-3">
                <MapPin className="w-5 h-5 flex-shrink-0 text-primary" />
                <span>Bugema, Luwero District, Uganda</span>
              </li>
              <li className="flex gap-3">
                <Phone className="w-5 h-5 flex-shrink-0 text-primary" />
                <span> +256 772 411 943</span>
              </li>
              <li className="flex gap-3">
                <Mail className="w-5 h-5 flex-shrink-0 text-primary" />
                <span>info@buvs.ac.ug</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center text-sm opacity-90">
          <p>&copy; {new Date().getFullYear()} Bugema University Vocational School. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
