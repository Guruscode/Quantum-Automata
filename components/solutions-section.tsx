"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Workflow, BarChart3, Zap, ArrowRight } from "lucide-react"

const solutions = [
  {
    icon: Workflow,
    title: "Workflow Optimization",
    description: "Streamline your business processes with intelligent workflow automation that adapts to your needs.",
    gradient: "gradient-1",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop&crop=center",
  },
  {
    icon: BarChart3,
    title: "Real-time Analytics",
    description:
      "Get actionable insights with advanced analytics and real-time monitoring of your automated processes.",
    gradient: "gradient-2",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop&crop=center",
  },
  {
    icon: Zap,
    title: "Seamless Integration",
    description: "Connect with your existing tools and platforms through our comprehensive integration ecosystem.",
    gradient: "gradient-3",
    image: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=400&h=200&fit=crop&crop=center",
  },
]

export function SolutionsSection() {
  return (
    <section id="solutions" className="py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading font-bold text-3xl lg:text-4xl text-foreground mb-4">
            AI-Driven Automation Solutions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our intelligent solutions are engineered to automate complex business processes, enabling you to focus on
            strategic growth and innovation.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <motion.div
              key={solution.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <Card className="border-border hover:shadow-2xl transition-all duration-300 bg-card/50 backdrop-blur overflow-hidden">
                <div className="relative h-48 overflow-hidden">
                  <motion.img
                    src={solution.image}
                    alt={solution.title}
                    className="w-full h-full object-cover transition-transform duration-300"
                    whileHover={{ scale: 1.05 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className={`absolute top-4 left-4 h-12 w-12 rounded-xl ${solution.gradient} flex items-center justify-center animate-pulse-glow`}
                  >
                    <solution.icon className="h-6 w-6 text-white" />
                  </motion.div>
                </div>
                <CardHeader>
                  <CardTitle className="font-heading">{solution.title}</CardTitle>
                  <CardDescription>{solution.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <motion.div whileHover={{ x: 5 }}>
                    <Button variant="ghost" className="p-0 h-auto text-primary hover:text-primary/80">
                      Learn More <ArrowRight className="ml-1 h-4 w-4" />
                    </Button>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
