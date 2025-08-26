"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const team = [
  {
    name: "Dr. Elena Voss",
    role: "Chief AI Scientist",
    description: "Leading AI research with 15+ years in machine learning and automation systems.",
    image: "/professional-headshot-of-dr-elena-voss.png",
    initials: "EV",
    gradient: "gradient-1",
  },
  {
    name: "Rajiv Kumar",
    role: "Head of Engineering",
    description: "Expert systems architect specializing in scalable automation infrastructure.",
    image: "/professional-headshot-of-rajiv-kumar.png",
    initials: "RK",
    gradient: "gradient-2",
  },
  {
    name: "Sophia Martinez",
    role: "Product Strategy Director",
    description: "Driving product innovation with deep expertise in business process optimization.",
    image: "/professional-headshot-of-sophia-martinez.png",
    initials: "SM",
    gradient: "gradient-3",
  },
  {
    name: "James Tanaka",
    role: "Customer Success Lead",
    description: "Ensuring seamless customer experiences and successful automation implementations.",
    image: "/professional-headshot-of-james-tanaka.png",
    initials: "JT",
    gradient: "gradient-1",
  },
]

export function TeamSection() {
  return (
    <section id="team" className="py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading font-bold text-3xl lg:text-4xl text-foreground mb-4">Meet the Quantum Minds</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            The visionaries driving the future of business automation forward.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <Card className="text-center border-border hover:shadow-2xl transition-all duration-300 bg-card/50 backdrop-blur">
                <CardHeader>
                  <motion.div whileHover={{ scale: 1.1, rotate: 5 }} className="mx-auto mb-4">
                    <Avatar className="h-20 w-20 ring-4 ring-primary/20">
                      <AvatarImage src={member.image || "/placeholder.svg"} />
                      <AvatarFallback className={`${member.gradient} text-white text-lg font-bold`}>
                        {member.initials}
                      </AvatarFallback>
                    </Avatar>
                  </motion.div>
                  <CardTitle className="font-heading">{member.name}</CardTitle>
                  <CardDescription className="font-semibold text-primary">{member.role}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{member.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
