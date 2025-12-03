"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const rooms = [
  {
    id: 1,
    name: "Deluxe Suite",
    description: "Spacious suite with premium amenities and city views",
    price: "₹24,900",
    features: ["King Bed", "Marble Bathroom", "City View", "Smart TV"],
    imageQuery: "luxury deluxe hotel suite with king bed marble bathroom city views",
  },
  {
    id: 2,
    name: "Executive Room",
    description: "Modern room designed for discerning travelers",
    price: "₹16,600",
    features: ["Queen Bed", "Rainfall Shower", "Work Desk", "Minibar"],
    imageQuery: "modern executive hotel room with queen bed rainfall shower work desk",
  },
  {
    id: 3,
    name: "Presidential Suite",
    description: "Our most luxurious accommodation with exclusive access",
    price: "₹49,900",
    features: ["Multi-room", "Private Spa", "Chef's Kitchen", "Panoramic Views"],
    imageQuery: "luxury presidential suite with private spa chef kitchen panoramic views",
  },
]

export function Rooms() {
  return (
    <section id="rooms" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-4">Our Rooms</h2>
          <p className="text-foreground/70 text-lg">Handcrafted spaces designed for your comfort</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <Card key={room.id} className="bg-card border-border hover:shadow-lg transition-shadow">
              <div className="h-64 bg-gradient-to-br from-primary/20 to-accent/20 relative overflow-hidden">
                <img
                  src={`/.jpg?key=fdrmr&height=256&width=400&query=${encodeURIComponent(room.imageQuery)}`}
                  alt={room.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle className="font-serif text-2xl">{room.name}</CardTitle>
                <CardDescription className="text-foreground/70">{room.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-2xl font-bold text-primary">
                    {room.price} <span className="text-lg text-foreground/60 font-normal">per night</span>
                  </p>
                  <ul className="space-y-2">
                    {room.features.map((feature, idx) => (
                      <li key={idx} className="text-foreground/70 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
