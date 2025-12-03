"use client"

import { Button } from "@/components/ui/button"

export function Header() {
  const scrollToBooking = () => {
    const bookingSection = document.getElementById("booking")
    bookingSection?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-sm"></div>
            <span className="font-serif text-2xl font-bold text-primary">Luxe Haven</span>
          </div>

          <nav className="hidden md:flex gap-8">
            <a href="#rooms" className="text-foreground/80 hover:text-foreground transition-colors">
              Rooms
            </a>
            <a href="#amenities" className="text-foreground/80 hover:text-foreground transition-colors">
              Amenities
            </a>
            <a href="#contact" className="text-foreground/80 hover:text-foreground transition-colors">
              Contact
            </a>
          </nav>

          <Button onClick={scrollToBooking} className="bg-primary hover:bg-primary/90 text-primary-foreground">
            Book Now
          </Button>
        </div>
      </div>
    </header>
  )
}
