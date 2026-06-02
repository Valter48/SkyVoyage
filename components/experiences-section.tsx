"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Star, Quote, MapPin, Globe, Compass } from "lucide-react"

const reviews = [
  {
    name: "Kovács Anna",
    avatar: "KA",
    destination: "Bali, Indonézia",
    rating: 5,
    text: "Csodálatos utazás volt Balira a légitársasággal. A személyzet rendkívül segítőkész volt, az ételek finomak voltak, és a repülés zökkenőmentes volt. Nagyon ajánlom mindenkinek!",
  },
  {
    name: "Nagy Péter",
    avatar: "NP",
    destination: "New York, USA",
    rating: 4,
    text: "Az út New Yorkba fantasztikus volt. A repülőgép kényelmes volt, bár a beszállás kicsit kaotikus volt. Összességében jó élmény volt, és biztosan újra velük utazom.",
  },
  {
    name: "Szabó Mária",
    avatar: "SM",
    destination: "Tokió, Japán",
    rating: 5,
    text: "Fantasztikus élmény volt! A fedélzeti szórakoztatás kiváló, és a személyzet mindvégig kedves és segítőkész volt. A Tokió-Budapest járat tökéletes választás!",
  },
]

const stories = [
  {
    title: "Egy hét Tokióban",
    icon: Globe,
    description: "Tokió egy lenyűgöző város, tele kontrasztokkal. A modern felhőkarcolók és a hagyományos templomok harmonikusan élnek egymás mellett.",
    highlight: "Japán",
  },
  {
    title: "Kalandozás az Amazonas esőerdőiben",
    icon: Compass,
    description: "Az Amazonas esőerdeje egy teljesen más világ. A dzsungel hangjai, a színes madarak és a hatalmas fák lenyűgözőek.",
    highlight: "Brazília",
  },
]

export function ExperiencesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section
      id="elmenyek"
      ref={ref}
      className="relative py-24 overflow-hidden"
      style={{
        backgroundImage: `url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bg18-oAwtmXUq0fImL2yZIzNhfE0kVrd5ac.png')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-white via-white/98 to-white" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Utasaink mondták
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground font-serif mb-4">
            Élmények és vélemények
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Olvassa el utasaink beszámolóit és fedezze fel az inspiráló utazási történeteket
          </p>
        </motion.div>

        {/* Reviews */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
          {reviews.map((review, index) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-border/50"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/70 rounded-full flex items-center justify-center text-primary-foreground font-bold">
                  {review.avatar}
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">{review.name}</h4>
                  <div className="flex items-center gap-1 text-muted-foreground text-sm">
                    <MapPin className="w-3 h-3" />
                    {review.destination}
                  </div>
                </div>
              </div>

              <div className="flex gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < review.rating
                        ? "text-amber-500 fill-amber-500"
                        : "text-muted-foreground/30"
                    }`}
                  />
                ))}
              </div>

              <div className="relative">
                <Quote className="absolute -top-1 -left-1 w-6 h-6 text-primary/20" />
                <p className="text-muted-foreground text-sm leading-relaxed pl-4">
                  {review.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Travel Stories */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          {stories.map((story, index) => (
            <div
              key={story.title}
              className="bg-gradient-to-br from-secondary/50 to-secondary/20 rounded-2xl p-6 lg:p-8 border border-border/50 hover:border-primary/30 transition-colors duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                  <story.icon className="w-5 h-5 text-primary" />
                </div>
                <span className="px-3 py-1 bg-accent/20 text-accent-foreground text-xs font-medium rounded-full">
                  {story.highlight}
                </span>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{story.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{story.description}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
