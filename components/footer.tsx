import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-serif text-xl font-bold mb-4">Luxe Haven</h3>
            <p className="text-background/80">
              Experience luxury redefined with world-class service and exquisite accommodations.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-background/80">
              <li>
                <Link href="#rooms" className="hover:text-background">
                  Rooms
                </Link>
              </li>
              <li>
                <Link href="#amenities" className="hover:text-background">
                  Amenities
                </Link>
              </li>
              <li>
                <Link href="#booking" className="hover:text-background">
                  Booking
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-background/80">
              <li>Phone: +1 (555) 123-4567</li>
              <li>Email: info@luxehaven.com</li>
              <li>Address: 123 Luxury Lane, Premium City</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <ul className="space-y-2 text-background/80">
              <li>
                <Link href="#" className="hover:text-background">
                  Instagram
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-background">
                  Facebook
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-background">
                  Twitter
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 text-center text-background/60">
          <p>&copy; 2025 Luxe Haven Hotel. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
