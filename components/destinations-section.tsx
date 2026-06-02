"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Plane, Star } from "lucide-react"

const destinations = [
  {
    name: "Németország",
    location: "Berlin",
    price: 189,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/germany-yExio52OLoU9aC7b1QEhQika9Yti5j.jpg",
    rating: 4.9,
  },
  {
    name: "Franciaország",
    location: "Párizs",
    price: 199,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/france-BDvLEfkSe1tyXyEICujSSHEcwOQsGL.jpg",
    rating: 4.8,
  },
  {
    name: "Görögország",
    location: "Santorini",
    price: 279,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/greece-8iawH9l5sq9bdjUJm1wm824lVInLCW.jpg",
    rating: 4.9,
  },
  {
    name: "Észtország",
    location: "Tallinn",
    price: 159,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/estonia-0v8DpqoCL00pdnsAHVxEe5QDFpwiC7.webp",
    rating: 4.7,
  },
  {
    name: "India",
    location: "Taj Mahal",
    price: 449,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/india-8WfZRpukgn0ddoNUXQWrDueVyBmobr.jpeg",
    rating: 4.8,
  },
  {
    name: "Ciprus",
    location: "Seychelles",
    price: 399,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/cyprus-1crxuv8eYddbmSB3bsFgjTV2PKHbK2.jpg",
    rating: 4.9,
  },
]

export function DestinationsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section
      id="uticelok"
      ref={ref}
      className="relative py-24 overflow-hidden"
      style={{
        backgroundImage: `url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bg1-W1jZYB1IplW6vkouDCiXtYgyq8qQ3W.png')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-white via-white/95 to-white/90" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Népszerű úticélok
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground font-serif mb-4">
            Fedezze fel álmai úticélját
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Válogasson legkeresettebb úticéljaink közül és foglaljon most kedvező áron!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((dest, index) => (
            <motion.div
              key={dest.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative h-80 rounded-3xl overflow-hidden shadow-xl">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                {/* Rating Badge */}
                <div className="absolute top-4 right-4 flex items-center gap-1 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  <span className="text-sm font-semibold text-foreground">{dest.rating}</span>
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-end justify-between">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1">{dest.name}</h3>
                      <p className="text-white/80 text-sm">{dest.location}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-xl">
                        <Plane className="w-4 h-4 text-white" />
                        <span className="text-xl font-bold text-white">{dest.price}€</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white text-primary font-semibold px-8 py-3 rounded-full shadow-lg"
                  >
                    Foglalás
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
