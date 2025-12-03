import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="min-h-screen relative overflow-hidden bg-gradient-to-b from-secondary to-background">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "url('/luxury-hotel-lobby-interior-with-marble-and-elegan.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.15,
        }}
      ></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-screen flex flex-col justify-center items-center text-center">
        <div className="space-y-6">
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground text-balance">
            Luxury Redefined
          </h1>

          <p className="text-xl text-foreground/80 max-w-2xl mx-auto text-balance leading-relaxed">
            Experience unparalleled elegance and world-class hospitality at Luxe Haven Hotel, where every moment becomes
            a cherished memory.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg">
              Book Your Stay
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="px-8 py-6 text-lg border-primary text-primary hover:bg-primary/5 bg-transparent"
            >
              Explore Rooms
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
