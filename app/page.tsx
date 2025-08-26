"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { Bot, CheckCircle, ArrowRight, Star, Building2, Globe, Shield, Zap, Users } from "lucide-react"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { SolutionsSection } from "@/components/solutions-section"
import { ProductsSection } from "@/components/products-section"
import { TeamSection } from "@/components/team-section"

export default function HomePage() {
  const testimonials = [
    {
      quote:
        "Quantum Automata has transformed how we operate. The AI-driven automation has saved us countless hours and improved our efficiency dramatically.",
      author: "Sarah Johnson",
      title: "CEO at TechCorp",
      company: "TechCorp",
      icon: Building2,
      rating: 5,
    },
    {
      quote:
        "The seamless integration and powerful analytics have revolutionized our workflow. We've seen a 300% increase in productivity since implementation.",
      author: "Michael Chen",
      title: "CTO at InnovateLabs",
      company: "InnovateLabs",
      icon: Zap,
      rating: 5,
    },
    {
      quote:
        "Outstanding customer support and robust automation tools. Quantum Automata is an essential part of our business infrastructure.",
      author: "Emily Rodriguez",
      title: "Operations Director at GlobalTech",
      company: "GlobalTech",
      icon: Globe,
      rating: 5,
    },
    {
      quote:
        "The security features and enterprise-grade solutions give us complete confidence. Our team productivity has never been higher.",
      author: "David Park",
      title: "VP of Engineering at SecureFlow",
      company: "SecureFlow",
      icon: Shield,
      rating: 5,
    },
    {
      quote:
        "Incredible ROI and user-friendly interface. The automation capabilities have streamlined our entire operation seamlessly.",
      author: "Lisa Thompson",
      title: "Head of Operations at ScaleUp",
      company: "ScaleUp",
      icon: Users,
      rating: 5,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <SolutionsSection />
      <ProductsSection />
      <TeamSection />

      {/* Automation in Action */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-3xl lg:text-4xl text-foreground mb-4">Automation in Action</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See how leading companies are transforming their operations with our solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-border hover:shadow-lg transition-shadow overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=300&fit=crop&crop=center"
                  alt="Trading dashboard with charts and analytics"
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <Badge variant="outline" className="absolute top-4 left-4 bg-white/90 text-foreground">
                  Case Study
                </Badge>
              </div>
              <CardHeader>
                <CardTitle className="font-heading">Vertex Capital</CardTitle>
                <CardDescription>
                  Automated trading operations resulting in 40% increased efficiency and reduced manual errors.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-primary">40%</div>
                  <Button variant="ghost" size="sm">
                    Read More <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1553484771-371a605b060b?w=400&h=300&fit=crop&crop=center"
                  alt="Customer support team using AI chatbots"
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <Badge variant="outline" className="absolute top-4 left-4 bg-white/90 text-foreground">
                  Case Study
                </Badge>
              </div>
              <CardHeader>
                <CardTitle className="font-heading">GreenTech</CardTitle>
                <CardDescription>
                  Streamlined customer support with AI chatbots, achieving 60% faster response times.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-accent">60%</div>
                  <Button variant="ghost" size="sm">
                    Read More <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=300&fit=crop&crop=center"
                  alt="Cryptocurrency portfolio management dashboard"
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <Badge variant="outline" className="absolute top-4 left-4 bg-white/90 text-foreground">
                  Case Study
                </Badge>
              </div>
              <CardHeader>
                <CardTitle className="font-heading">CryptoInvest</CardTitle>
                <CardDescription>
                  Enhanced portfolio management with automated rebalancing and risk assessment tools.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-chart-2">25%</div>
                  <Button variant="ghost" size="sm">
                    Read More <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 bg-card/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-3xl lg:text-4xl text-foreground mb-4">
              Simple, Scalable Pricing
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose the perfect plan for your business needs. Scale up as you grow.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="font-heading">Starter</CardTitle>
                <div className="text-3xl font-bold text-foreground">
                  $39<span className="text-lg text-muted-foreground">/mo</span>
                </div>
                <CardDescription>Perfect for small businesses getting started with automation</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    <span className="text-sm">Basic workflow automation</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    <span className="text-sm">Email support</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    <span className="text-sm">5 integrations</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    <span className="text-sm">Basic analytics</span>
                  </li>
                </ul>
                <Button className="w-full">Get Started</Button>
              </CardContent>
            </Card>

            <Card className="border-primary shadow-lg relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-primary text-primary-foreground">Most Popular</Badge>
              </div>
              <CardHeader>
                <CardTitle className="font-heading">Professional</CardTitle>
                <div className="text-3xl font-bold text-foreground">
                  $299<span className="text-lg text-muted-foreground">/mo</span>
                </div>
                <CardDescription>Advanced automation for growing businesses</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    <span className="text-sm">Advanced workflow automation</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    <span className="text-sm">Priority support</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    <span className="text-sm">Unlimited integrations</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    <span className="text-sm">Advanced analytics</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    <span className="text-sm">Custom workflows</span>
                  </li>
                </ul>
                <Button className="w-full bg-primary hover:bg-primary/90">Get Started</Button>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="font-heading">Enterprise</CardTitle>
                <div className="text-3xl font-bold text-foreground">Custom</div>
                <CardDescription>Tailored solutions for large organizations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    <span className="text-sm">Enterprise-grade automation</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    <span className="text-sm">Dedicated account manager</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    <span className="text-sm">Custom integrations</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    <span className="text-sm">Advanced security</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    <span className="text-sm">SLA guarantee</span>
                  </li>
                </ul>
                <Button variant="outline" className="w-full bg-transparent">
                  Contact Sales
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Trusted by Industry Leaders */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-3xl lg:text-4xl text-foreground mb-4">
              Trusted by Industry Leaders
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join thousands of companies that trust Quantum Automata to power their business automation.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Carousel className="w-full">
              <CarouselContent>
                {testimonials.map((testimonial, index) => (
                  <CarouselItem key={index}>
                    <div className="p-6">
                      <Card className="border-border shadow-lg">
                        <CardContent className="pt-8 pb-8">
                          <div className="text-center">
                            <div className="flex items-center justify-center mb-6">
                              <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                                <testimonial.icon className="h-8 w-8 text-primary" />
                              </div>
                            </div>

                            <div className="flex items-center justify-center space-x-1 mb-6">
                              {[...Array(testimonial.rating)].map((_, i) => (
                                <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                              ))}
                            </div>

                            <blockquote className="text-lg text-muted-foreground mb-6 italic max-w-2xl mx-auto">
                              "{testimonial.quote}"
                            </blockquote>

                            <div className="space-y-1">
                              <p className="font-semibold text-foreground">{testimonial.author}</p>
                              <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                              <Badge variant="outline" className="mt-2">
                                {testimonial.company}
                              </Badge>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-4" />
              <CarouselNext className="right-4" />
            </Carousel>
          </div>

          <div className="mt-16">
            <p className="text-center text-sm text-muted-foreground mb-8">Trusted by leading companies worldwide</p>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center opacity-60">
              <div className="flex items-center justify-center">
                <Building2 className="h-10 w-10 text-muted-foreground" />
              </div>
              <div className="flex items-center justify-center">
                <Zap className="h-10 w-10 text-muted-foreground" />
              </div>
              <div className="flex items-center justify-center">
                <Globe className="h-10 w-10 text-muted-foreground" />
              </div>
              <div className="flex items-center justify-center">
                <Shield className="h-10 w-10 text-muted-foreground" />
              </div>
              <div className="flex items-center justify-center">
                <Users className="h-10 w-10 text-muted-foreground" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="contact" className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading font-bold text-3xl lg:text-4xl mb-4">Ready to Automate Your Future?</h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Join the automation revolution and transform your business operations today.
          </p>
          <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
            Start Your Free Trial
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                  <Bot className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="font-heading font-bold text-xl">Quantum Automata</span>
              </div>
              <p className="text-muted-foreground text-sm">
                Automating the future of business with AI-driven solutions.
              </p>
            </div>

            <div>
              <h3 className="font-heading font-semibold mb-4">Products</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    FX Auto Bot
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    TG Bot (Whip)
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    DataStreamHelper
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Email Automation
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-heading font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-heading font-semibold mb-4">Resources</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    API Reference
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Support
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border mt-12 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 Quantum Automata. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
