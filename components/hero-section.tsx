"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { Plane, Calendar, ArrowRight, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

const destinations = [
  "USA", "Kanada", "Egyesült Királyság", "India", "Franciaország",
  "Németország", "Görögország", "Spanyolország", "Észtország", "Ciprus"
]

export function HeroSection() {
  const [tripType, setTripType] = useState<"return" | "oneway">("return")
  const [departure, setDeparture] = useState("")
  const [arrival, setArrival] = useState("")

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: `url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bg-HCLe4U6XqVYxVHmMfEwEqEkBtbGdGJ.png')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/70 to-transparent" />
      </div>

      {/* Animated Plane */}
      <motion.div
        className="absolute right-0 top-1/2 -translate-y-1/2 hidden lg:block"
        initial={{ x: 200, opacity: 0, rotate: -10 }}
        animate={{ x: 0, opacity: 1, rotate: 15 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <motion.img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/plane-9gLw9FRUqfieUbb4S7s1RcNl9rlPBr.png"
          alt="Repülőgép"
          className="w-[700px] drop-shadow-2xl"
          animate={{
            y: [0, -20, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </motion.div>

      {/* Content */}
      <div className="container mx-auto px-6 py-24 lg:py-32 relative z-10">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6">
              <Plane className="w-4 h-4" />
              Prémium repülési élmény
            </span>

            <h1 className="text-5xl lg:text-7xl font-bold text-foreground leading-tight mb-6 font-serif">
              Fedezze fel a{" "}
              <span className="text-primary relative">
                világot
                <motion.span
                  className="absolute -bottom-2 left-0 w-full h-1 bg-primary/30 rounded-full"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                />
              </span>
              <br />
              járatainkkal
            </h1>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Utazzon kényelmesen és biztonságosan a világ legjobb
              úticéljaira. Foglaljon most és élvezze a prémium szolgáltatásainkat!
            </p>
          </motion.div>

          {/* Booking Form */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="bg-white/80 backdrop-blur-lg rounded-3xl p-6 lg:p-8 shadow-2xl border border-white/50"
          >
            <div className="flex gap-4 mb-6">
              <button
                onClick={() => setTripType("return")}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  tripType === "return"
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                Oda-vissza
              </button>
              <button
                onClick={() => setTripType("oneway")}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  tripType === "oneway"
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                Egyirányú
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />
                <select
                  value={departure}
                  onChange={(e) => setDeparture(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-secondary/50 rounded-xl border-0 text-foreground focus:ring-2 focus:ring-primary outline-none appearance-none cursor-pointer"
                >
                  <option value="">Honnan indul?</option>
                  {destinations.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-accent" />
                <select
                  value={arrival}
                  onChange={(e) => setArrival(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-secondary/50 rounded-xl border-0 text-foreground focus:ring-2 focus:ring-primary outline-none appearance-none cursor-pointer"
                >
                  <option value="">Hova utazik?</option>
                  {destinations.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />
                <input
                  type="date"
                  className="w-full pl-12 pr-4 py-4 bg-secondary/50 rounded-xl border-0 text-foreground focus:ring-2 focus:ring-primary outline-none"
                />
              </div>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />
                <input
                  type="date"
                  className="w-full pl-12 pr-4 py-4 bg-secondary/50 rounded-xl border-0 text-foreground focus:ring-2 focus:ring-primary outline-none"
                  disabled={tripType === "oneway"}
                />
              </div>
            </div>

            <Button className="w-full py-6 text-lg font-semibold rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground group">
              Járatok keresése
              <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Floating Elements */}
      <motion.div
        className="absolute bottom-20 right-20 hidden xl:block"
        animate={{
          y: [0, -15, 0],
          rotate: [0, 5, 0],
        }}
        transition={{ duration: 5, repeat: Infinity }}
      >
        <div className="bg-white/90 backdrop-blur-lg rounded-2xl p-4 shadow-xl">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <Plane className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">500+ úticél</p>
              <p className="text-xs text-muted-foreground">Világszerte</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
