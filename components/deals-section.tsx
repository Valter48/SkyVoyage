"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Plane, Tag, Sparkles, Clock, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const deals = [
  {
    destination: "Párizs",
    country: "Franciaország",
    discount: "30%",
    originalPrice: 200,
    salePrice: 140,
    type: "Kedvezményes",
    badge: "Népszerű",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/france-BDvLEfkSe1tyXyEICujSSHEcwOQsGL.jpg",
  },
  {
    destination: "Bangkok",
    country: "Thaiföld",
    discount: "2=1",
    originalPrice: 600,
    salePrice: 300,
    type: "2 az 1-ben",
    badge: "Legjobb ajánlat",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/india-8WfZRpukgn0ddoNUXQWrDueVyBmobr.jpeg",
  },
  {
    destination: "New York",
    country: "USA",
    discount: "40%",
    originalPrice: 500,
    salePrice: 300,
    type: "Last Minute",
    badge: "Korlátozott",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/germany-yExio52OLoU9aC7b1QEhQika9Yti5j.jpg",
  },
]

export function DealsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section
      id="akciok"
      ref={ref}
      className="relative py-24 bg-gradient-to-br from-primary/5 via-background to-accent/5"
    >
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            className="inline-flex items-center gap-2 px-4 py-2 bg-accent/20 text-foreground rounded-full text-sm font-medium mb-4"
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Sparkles className="w-4 h-4 text-accent" />
            E heti akciók
          </motion.span>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground font-serif mb-4">
            Akciók és Kedvezmények
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Ne hagyja ki legjobb ajánlatainkat! Foglaljon most és spóroljon az álmai utazásán.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {deals.map((deal, index) => (
            <motion.div
              key={deal.destination}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group"
            >
              <div className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-border/50">
                {/* Image Section */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={deal.image}
                    alt={deal.destination}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-full">
                      {deal.discount} kedvezmény
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-medium rounded-full">
                      {deal.badge}
                    </span>
                  </div>

                  {/* Destination Overlay */}
                  <div className="absolute bottom-4 left-4">
                    <h3 className="text-2xl font-bold text-white">{deal.destination}</h3>
                    <p className="text-white/80 text-sm">{deal.country}</p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-2 text-muted-foreground text-sm mb-4">
                    <Tag className="w-4 h-4" />
                    <span>{deal.type}</span>
                    <span className="mx-2">•</span>
                    <Clock className="w-4 h-4" />
                    <span>Korlátozott ideig</span>
                  </div>

                  <div className="flex items-end justify-between mb-6">
                    <div>
                      <p className="text-sm text-muted-foreground line-through">
                        Eredeti ár: {deal.originalPrice}€
                      </p>
                      <div className="flex items-center gap-2">
                        <Plane className="w-5 h-5 text-primary" />
                        <span className="text-3xl font-bold text-primary">
                          {deal.salePrice}€
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-sm text-muted-foreground">Megtakarítás</span>
                      <p className="text-lg font-bold text-accent">
                        {deal.originalPrice - deal.salePrice}€
                      </p>
                    </div>
                  </div>

                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl py-6 group/btn">
                    Foglalás most
                    <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 bg-gradient-to-r from-primary via-primary/90 to-primary/80 rounded-3xl p-8 lg:p-12 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-40 h-40 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-60 h-60 bg-white rounded-full translate-x-1/3 translate-y-1/3" />
          </div>

          <div className="relative z-10">
            <h3 className="text-2xl lg:text-3xl font-bold text-primary-foreground mb-4">
              Iratkozzon fel hírlevelünkre!
            </h3>
            <p className="text-primary-foreground/80 mb-6 max-w-xl mx-auto">
              Legyen az elsők között, aki értesül az exkluzív ajánlatokról és kedvezményekről.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="E-mail címe"
                className="flex-1 px-6 py-4 rounded-xl bg-white/20 backdrop-blur-sm text-primary-foreground placeholder:text-primary-foreground/60 border border-white/30 focus:border-white focus:outline-none"
              />
              <Button className="bg-white text-primary hover:bg-white/90 rounded-xl px-8 py-4 font-semibold">
                Feliratkozás
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
