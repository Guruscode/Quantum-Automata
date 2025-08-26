"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

const products = [
  {
    badge: "AI Assistant",
    title: "FX Auto Bot",
    description:
      "Intelligent trading automation for forex markets with advanced risk management and real-time analysis.",
    gradient: "gradient-1",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=250&fit=crop&auto=format",
  },
  {
    badge: "Automation",
    title: "TG Bot (Whip)",
    description:
      "Advanced Telegram bot automation for customer service, marketing campaigns, and community management.",
    gradient: "gradient-2",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=250&fit=crop&auto=format",
  },
  {
    badge: "Analytics",
    title: "DataStreamHelper",
    description: "Real-time data processing and analytics platform for business intelligence and decision making.",
    gradient: "gradient-3",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop&auto=format",
  },
  {
    badge: "Communication",
    title: "Email Automation",
    description:
      "Comprehensive email marketing automation with personalization, segmentation, and performance tracking.",
    gradient: "gradient-1",
    image: "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=400&h=250&fit=crop&auto=format",
  },
  {
    badge: "Enterprise",
    title: "Database Solutions",
    description: "Scalable database management and optimization tools for enterprise-level data operations.",
    gradient: "gradient-2",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=250&fit=crop&auto=format",
  },
]

export function ProductsSection() {
  return (
    <section id="products" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading font-bold text-3xl lg:text-4xl text-foreground mb-4">Our Flagship Products</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Specialized AI automation tools designed to meet the needs of modern businesses and organizations.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <motion.div
              key={product.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, scale: 1.02 }}
              className={index === 4 ? "md:col-span-2 lg:col-span-1" : ""}
            >
              <Card className="border-border hover:shadow-2xl transition-all duration-300 bg-card/50 backdrop-blur h-full overflow-hidden">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.title}
                    fill
                    className="object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  <motion.div whileHover={{ scale: 1.05 }} className="absolute top-4 left-4">
                    <Badge variant="secondary" className={`${product.gradient} text-white border-0`}>
                      {product.badge}
                    </Badge>
                  </motion.div>
                </div>
                <CardHeader>
                  <CardTitle className="font-heading">{product.title}</CardTitle>
                  <CardDescription>{product.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button className={`w-full ${product.gradient} text-white border-0 hover:opacity-90`}>
                      Learn More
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
