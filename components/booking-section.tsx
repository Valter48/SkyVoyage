"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Search, Armchair, Utensils, User, CreditCard, Mail, CheckCircle } from "lucide-react"

const steps = [
  {
    icon: Search,
    title: "Járat kiválasztása",
    description: "Válassza ki az indulási és érkezési helyet, valamint az utazás dátumát.",
  },
  {
    icon: Armchair,
    title: "Ülőhely foglalása",
    description: "Válassza ki a kívánt ülőhelyet a repülőgép térképén.",
  },
  {
    icon: Utensils,
    title: "Kiegészítő szolgáltatások",
    description: "Adjon hozzá extra poggyászt, speciális étkezést vagy egyéb szolgáltatásokat.",
  },
  {
    icon: User,
    title: "Utasadatok megadása",
    description: "Töltse ki az utasok személyes adatait és elérhetőségeit.",
  },
  {
    icon: CreditCard,
    title: "Fizetés",
    description: "Válassza ki a kívánt fizetési módot és véglegesítse a foglalást.",
  },
  {
    icon: Mail,
    title: "Visszaigazolás",
    description: "E-mailben megkapja a visszaigazolást és a beszállókártyát.",
  },
]

const tips = [
  "Foglaljon minél korábban a legjobb árakért.",
  "Legyen rugalmas az utazási dátumokkal kapcsolatban.",
  "Iratkozzon fel hírlevelünkre az exkluzív ajánlatokért.",
  "Használja mobilalkalmazásunkat a gyors és egyszerű foglaláshoz.",
]

export function BookingSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section
      id="foglalas"
      ref={ref}
      className="relative py-24 bg-gradient-to-b from-secondary/30 to-background"
    >
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Egyszerű foglalás
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground font-serif mb-4">
            Foglalási folyamat
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Néhány egyszerű lépésben foglalhatja le álmai utazását
          </p>
        </motion.div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group"
            >
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 h-full border border-border/50">
                <div className="flex items-start gap-4">
                  <div className="relative">
                    <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                      <step.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                    </div>
                    <span className="absolute -top-2 -right-2 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold">
                      {index + 1}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tips Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-gradient-to-br from-primary to-primary/80 rounded-3xl p-8 lg:p-12"
        >
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-8">
            <div className="flex-1">
              <h3 className="text-2xl lg:text-3xl font-bold text-primary-foreground mb-4">
                Hasznos tippek a foglaláshoz
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {tips.map((tip, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle className="w-5 h-5 text-primary-foreground/80 mt-0.5 flex-shrink-0" />
                    <p className="text-primary-foreground/90 text-sm">{tip}</p>
                  </motion.div>
                ))}
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-primary font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-shadow"
            >
              Foglalás most
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
