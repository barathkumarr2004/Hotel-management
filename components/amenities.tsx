import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const amenities = [
  {
    icon: "🏊",
    name: "Swimming Pool",
    description: "Olympic-sized heated pool with sun deck",
  },
  {
    icon: "💆",
    name: "Spa & Wellness",
    description: "Full-service spa with therapeutic treatments",
  },
  {
    icon: "🍽️",
    name: "Fine Dining",
    description: "Michelin-starred restaurant with world-class cuisine",
  },
  {
    icon: "🏋️",
    name: "Fitness Center",
    description: "State-of-the-art gym with personal training",
  },
  {
    icon: "📚",
    name: "Library Lounge",
    description: "Quiet retreat with curated book collection",
  },
  {
    icon: "🎭",
    name: "Event Spaces",
    description: "Elegant venues for conferences and celebrations",
  },
]

export function Amenities() {
  return (
    <section id="amenities" className="py-20 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-4">World-Class Amenities</h2>
          <p className="text-foreground/70 text-lg">Everything you need for an unforgettable stay</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {amenities.map((amenity, idx) => (
            <Card key={idx} className="bg-card border-border hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="text-5xl mb-4">{amenity.icon}</div>
                <CardTitle className="text-xl">{amenity.name}</CardTitle>
                <CardDescription>{amenity.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
