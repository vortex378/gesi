"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Linkedin, Calendar, Award, Briefcase, ArrowRight, Menu, Code, Cloud, Database, Server, Zap, Mountain, Bike, Car } from 'lucide-react'
import Image from "next/image"
import Link from "next/link"

export default function Portfolio() {
  // Typewriter effect for rotating text
  const [currentTextIndex, setCurrentTextIndex] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)
  const [typingSpeed, setTypingSpeed] = useState(100)

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Fade animation states
  const [isVisible, setIsVisible] = useState(true)
  const [lastInteraction, setLastInteraction] = useState(Date.now())

  const rotatingTexts = [
    "Senior .NET Developer",
    "Azure Solutions Architect",
    "Cloud Native Specialist",
    "Full-Stack Engineer",
    "System Integration Expert",
  ]

  // Smooth scroll function
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
    setIsMobileMenuOpen(false)
    updateLastInteraction()
  }

  // Update last interaction time
  const updateLastInteraction = () => {
    setLastInteraction(Date.now())
    if (!isVisible) {
      setIsVisible(true)
    }
  }

  // Handle fade out/in effect
  useEffect(() => {
    const checkInactivity = () => {
      const now = Date.now()
      const timeSinceLastInteraction = now - lastInteraction

      if (timeSinceLastInteraction >= 10000 && isVisible) {
        // Fade out after 10 seconds
        setIsVisible(false)

        // Fade back in after 1 second
        setTimeout(() => {
          setIsVisible(true)
          setLastInteraction(Date.now())
        }, 1000)
      }
    }

    const interval = setInterval(checkInactivity, 1000)
    return () => clearInterval(interval)
  }, [lastInteraction, isVisible])

  // Track user interactions
  useEffect(() => {
    const handleUserActivity = () => {
      updateLastInteraction()
    }

    // Add event listeners for user activity
    const events = ["mousedown", "mousemove", "keypress", "scroll", "touchstart", "click"]
    events.forEach((event) => {
      document.addEventListener(event, handleUserActivity, true)
    })

    return () => {
      events.forEach((event) => {
        document.removeEventListener(event, handleUserActivity, true)
      })
    }
  }, [])

  // Hide v0 branding elements - MORE ROBUST VERSION
  useEffect(() => {
    const hideV0Elements = () => {
      try {
        // Selectors for common v0 branding elements
        const selectors = [
          'button[title*="Built with v0"]',
          'a[href*="v0.dev"]',
          '[data-v0-watermark]',
          '.v0-watermark',
          '.v0-badge',
          '[data-v0-t]', // Common attribute used by v0
          '[data-v0-id]', // Another common attribute
          '[aria-label*="v0"]',
          '[title*="v0"]',
          // More general selectors, but with caution
          'button:has(span:contains("Built with v0"))',
          'a:has(span:contains("Built with v0"))',
          'div:has(span:contains("Built with v0"))',
          'button:has(span:contains("Built with"))', // Catch "Built with" without "v0"
          'a:has(span:contains("Built with"))',
          'div:has(span:contains("Built with"))',
        ];

        selectors.forEach(selector => {
          try {
            const elements = document.querySelectorAll(selector);
            elements.forEach(element => {
              // Ensure we don't remove elements within our own portfolio content
              if (element instanceof HTMLElement && !element.closest('[data-portfolio-root]')) {
                element.remove(); // More definitive removal
              }
            });
          } catch (e) {
            // Silently ignore selector errors
          }
        });

        // Fallback for any remaining elements by text content
        const allElements = document.querySelectorAll('body *');
        allElements.forEach(element => {
          try {
            if (element instanceof HTMLElement && !element.closest('[data-portfolio-root]')) {
              const textContent = element.textContent?.toLowerCase();
              const titleAttribute = element.getAttribute('title')?.toLowerCase();
              const ariaLabelAttribute = element.getAttribute('aria-label')?.toLowerCase();

              if (
                (textContent?.includes('built with v0') ||
                textContent?.includes('built with') ||
                textContent?.includes('v0.dev')) ||
                (titleAttribute?.includes('built with v0') ||
                titleAttribute?.includes('built with') ||
                titleAttribute?.includes('v0.dev')) ||
                (ariaLabelAttribute?.includes('built with v0') ||
                ariaLabelAttribute?.includes('built with') ||
                ariaLabelAttribute?.includes('v0.dev'))
              ) {
                element.remove();
              }
            }
          } catch (e) {
            // Silently ignore errors during text content check
          }
        });

      } catch (e) {
        // Silently ignore all errors in the hideV0Elements function to prevent breaking the app
      }
    };

    // Run immediately and then frequently
    hideV0Elements();
    const interval = setInterval(hideV0Elements, 500); // Check every 500ms
    
    // Also run once after a short delay to catch elements that might render later
    const timeout = setTimeout(hideV0Elements, 1000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);


  useEffect(() => {
    const handleTyping = () => {
      const currentText = rotatingTexts[currentTextIndex]

      if (isDeleting) {
        setDisplayText(currentText.substring(0, displayText.length - 1))
        setTypingSpeed(50)
      } else {
        setDisplayText(currentText.substring(0, displayText.length + 1))
        setTypingSpeed(100)
      }

      if (!isDeleting && displayText === currentText) {
        setTimeout(() => setIsDeleting(true), 2000)
      } else if (isDeleting && displayText === "") {
        setIsDeleting(false)
        setCurrentTextIndex((prev) => (prev + 1) % rotatingTexts.length)
      }
    }

    const timer = setTimeout(handleTyping, typingSpeed)
    return () => clearTimeout(timer)
  }, [displayText, isDeleting, currentTextIndex, typingSpeed, rotatingTexts])

  return (
    <div
      className={`min-h-screen bg-white overflow-x-hidden transition-opacity duration-1000 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
      data-portfolio-root="true" // Added this attribute to mark your main content
    >
      {/* Enhanced Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md border-b border-gray-200/50 z-50 shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo/Brand */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">G</span>
              </div>
              <div>
                <div className="font-bold text-xl text-gray-900">Gesi Kadiu</div>
                <div className="text-xs text-blue-600 font-medium -mt-1">Senior .NET Developer</div>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection("hero")}
                className="relative text-gray-700 hover:text-blue-600 transition-all duration-300 font-medium group"
              >
                Home
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="relative text-gray-700 hover:text-blue-600 transition-all duration-300 font-medium group"
              >
                About
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="relative text-gray-700 hover:text-blue-600 transition-all duration-300 font-medium group"
              >
                Services
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
              </button>
              <button
                onClick={() => scrollToSection("experience")}
                className="relative text-gray-700 hover:text-blue-600 transition-all duration-300 font-medium group"
              >
                Experience
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="relative text-gray-700 hover:text-blue-600 transition-all duration-300 font-medium group"
              >
                Contact
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
              </button>
            </div>

            {/* Neon Glowing LinkedIn Button */}
            <div className="flex items-center gap-4">
              <Link href="https://www.linkedin.com/in/gesikadiu/" target="_blank" rel="noopener noreferrer">
                <Button
                  size="lg"
                  className="relative bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
                  style={{
                    boxShadow: `
                      0 0 20px rgba(59, 130, 246, 0.5),
                      0 0 40px rgba(59, 130, 246, 0.3),
                      0 0 60px rgba(59, 130, 246, 0.1),
                      inset 0 0 20px rgba(255, 255, 255, 0.1)
                    `,
                  }}
                >
                  {/* Rotating neon glow effect */}
                  <div
                    className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: `conic-gradient(from 0deg, transparent, rgba(59, 130, 246, 0.8), transparent)`,
                      animation: "spin 2s linear infinite",
                    }}
                  ></div>

                  {/* Pulsing neon outer glow */}
                  <div
                    className="absolute -inset-2 rounded-full blur-sm opacity-60 animate-pulse"
                    style={{
                      background: `radial-gradient(circle, rgba(59, 130, 246, 0.6) 0%, rgba(59, 130, 246, 0.3) 50%, transparent 100%)`,
                    }}
                  ></div>

                  {/* Button content */}
                  <div className="relative flex items-center gap-2 z-10">
                    <Linkedin className="h-5 w-5" />
                    <span className="hidden sm:inline">LinkedIn</span>
                  </div>
                </Button>
              </Link>

              {/* Mobile menu button */}
              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                <Menu className="h-6 w-6" />
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu with Smooth Transitions */}
        <div
          className={`lg:hidden border-t border-gray-200/50 bg-white/95 backdrop-blur-md overflow-hidden transition-all duration-300 ease-in-out ${
            isMobileMenuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="container mx-auto px-4 py-4">
            <div className="flex flex-col space-y-3">
              <button
                onClick={() => scrollToSection("hero")}
                className={`text-gray-700 hover:text-blue-600 transition-all duration-300 py-2 font-medium transform text-left ${
                  isMobileMenuOpen ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"
                }`}
                style={{ transitionDelay: isMobileMenuOpen ? "100ms" : "0ms" }}
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className={`text-gray-700 hover:text-blue-600 transition-all duration-300 py-2 font-medium transform text-left ${
                  isMobileMenuOpen ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"
                }`}
                style={{ transitionDelay: isMobileMenuOpen ? "150ms" : "0ms" }}
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className={`text-gray-700 hover:text-blue-600 transition-all duration-300 py-2 font-medium transform text-left ${
                  isMobileMenuOpen ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"
                }`}
                style={{ transitionDelay: isMobileMenuOpen ? "200ms" : "0ms" }}
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("experience")}
                className={`text-gray-700 hover:text-blue-600 transition-all duration-300 py-2 font-medium transform text-left ${
                  isMobileMenuOpen ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"
                }`}
                style={{ transitionDelay: isMobileMenuOpen ? "250ms" : "0ms" }}
              >
                Experience
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className={`text-gray-700 hover:text-blue-600 transition-all duration-300 py-2 font-medium transform text-left ${
                  isMobileMenuOpen ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"
                }`}
                style={{ transitionDelay: isMobileMenuOpen ? "300ms" : "0ms" }}
              >
                Contact
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Enhanced Hero Section */}
      <section
        id="hero"
        className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white overflow-hidden"
      >
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0 animate-pulse"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </div>

        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white/20 rounded-full animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 3}s`,
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-4 pt-24 pb-16 md:pt-28 md:pb-20 lg:pt-32 lg:pb-24">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-8">
              <div className="flex-1 text-center lg:text-left max-w-2xl">
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-400/30 rounded-full px-4 py-2 mb-6 animate-fade-in">
                  <Code className="h-4 w-4 text-yellow-400" />
                  <span className="text-sm font-medium bg-gradient-to-r from-blue-200 to-purple-200 bg-clip-text text-transparent">
                    Senior .NET Developer
                  </span>
                </div>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight animate-slide-up">
                  Gesi Kadiu
                </h1>

                {/* Typewriter Effect */}
                <h2 className="text-xl md:text-2xl lg:text-3xl font-light mb-6 text-blue-100 h-12 flex items-center justify-center lg:justify-start">
                  <span className="border-r-2 border-blue-300 pr-2 animate-pulse bg-gradient-to-r from-blue-200 via-purple-200 to-green-200 bg-clip-text text-transparent font-semibold">
                    {displayText}
                  </span>
                </h2>

                <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl leading-relaxed animate-fade-in-delay">
                  Delivering enterprise-grade web applications and cloud solutions with 9+ years of experience.
                  Specializing in Azure cloud-native development and system integration.
                </p>

                {/* Single CTA Button */}
                <div className="flex justify-center lg:justify-start mb-8">
                  <button onClick={() => scrollToSection("about")}>
                    <Button
                      size="lg"
                      variant="secondary"
                      className="text-blue-600 hover:text-blue-700 group relative overflow-hidden animate-slide-up-delay px-8 py-4 text-lg font-semibold"
                      style={{
                        boxShadow: `
                          0 0 15px rgba(255, 255, 255, 0.4),
                          0 0 30px rgba(255, 255, 255, 0.2),
                          0 0 45px rgba(255, 255, 255, 0.1)
                        `,
                      }}
                    >
                      <div
                        className="absolute -inset-1 rounded-lg blur opacity-30 group-hover:opacity-60 transition-opacity duration-300"
                        style={{
                          background: `linear-gradient(45deg, rgba(255, 255, 255, 0.6), rgba(59, 130, 246, 0.4))`,
                        }}
                      ></div>
                      <div className="relative flex items-center">
                        Click here!
                        <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </Button>
                  </button>
                </div>

                {/* Tech Stack Indicators */}
                <div className="flex flex-wrap items-center gap-6 justify-center lg:justify-start text-blue-100 animate-fade-in-delay-2">
                  <div className="flex items-center gap-2">
                    <Cloud className="h-5 w-5 text-blue-300" />
                    <span className="text-sm">Azure Certified</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Code className="h-5 w-5 text-green-400" />
                    <span className="text-sm">9+ Years .NET</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Server className="h-5 w-5 text-purple-400" />
                    <span className="text-sm">Enterprise Solutions</span>
                  </div>
                </div>
              </div>

              <div className="flex-shrink-0 relative animate-float lg:ml-8">
                <div className="relative w-56 h-56 md:w-72 md:h-72 lg:w-80 lg:h-80">
                  {/* Animated decorative rings */}
                  <div className="absolute inset-0 rounded-full border-2 border-blue-400/30 animate-spin-slow"></div>
                  <div className="absolute inset-4 rounded-full border border-blue-300/20 animate-pulse"></div>

                  <Image
                    src="/images/gesi-profile.jpg"
                    alt="Gesi Kadiu - Senior .NET Developer"
                    fill
                    className="rounded-full object-cover border-4 border-white shadow-2xl relative z-10"
                    priority
                  />

                  {/* Floating tech badges */}
                  <div className="absolute -top-4 -right-4 bg-white text-blue-600 rounded-full p-3 shadow-lg animate-bounce-slow">
                    <Cloud className="h-6 w-6" />
                  </div>
                  <div className="absolute -bottom-4 -left-4 bg-green-500 text-white rounded-full p-3 shadow-lg animate-bounce-slow-delay">
                    <Code className="h-6 w-6" />
                  </div>
                  <div className="absolute top-1/2 -left-8 bg-purple-500 text-white rounded-full p-2 shadow-lg animate-pulse">
                    <Database className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Animated Wave separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-16 animate-wave">
            <path
              d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
              fill="white"
            ></path>
          </svg>
        </div>
      </section>

      {/* Enhanced Stats Section */}
      <section id="services" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
            <div className="text-center group hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-colors">
                <Calendar className="h-8 w-8 text-blue-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">9+</div>
              <div className="text-gray-600">Years Experience</div>
            </div>
            <div className="text-center group hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-green-200 transition-colors">
                <Cloud className="h-8 w-8 text-green-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">50+</div>
              <div className="text-gray-600">Cloud Projects</div>
            </div>
            <div className="text-center group hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-purple-200 transition-colors">
                <Award className="h-8 w-8 text-purple-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">5</div>
              <div className="text-gray-600">Azure Certifications</div>
            </div>
            <div className="text-center group hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-orange-200 transition-colors">
                <Server className="h-8 w-8 text-orange-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">100+</div>
              <div className="text-gray-600">Enterprise Apps</div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Services Section */}
      <section className="py-16 bg-gradient-to-r from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 animate-fade-in">My Expertise</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto animate-fade-in-delay">
              Comprehensive .NET development and Azure cloud solutions for enterprise applications
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="hover:shadow-xl transition-all duration-500 border-0 shadow-lg group hover:-translate-y-2 animate-slide-up">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Code className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl">.NET Development</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="text-base mb-4">
                  Full-stack development with C#, .NET Core/5+, ASP.NET MVC, and RESTful APIs for enterprise
                  applications.
                </CardDescription>
                <Button
                  variant="outline"
                  size="sm"
                  className="group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 bg-transparent relative overflow-hidden"
                  style={{
                    boxShadow: `0 0 10px rgba(59, 130, 246, 0.3)`,
                  }}
                >
                  <div
                    className="absolute -inset-1 rounded blur opacity-0 group-hover:opacity-30 transition-opacity duration-300"
                    style={{
                      background: `linear-gradient(45deg, rgba(59, 130, 246, 0.6), rgba(59, 130, 246, 0.3))`,
                    }}
                  ></div>
                  <span className="relative">Learn More</span>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-all duration-500 border-0 shadow-lg group hover:-translate-y-2 animate-slide-up-delay">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Cloud className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl">Azure Cloud Solutions</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="text-base mb-4">
                  Cloud-native development with Azure services including App Services, Functions, Cosmos DB, and DevOps.
                </CardDescription>
                <Button
                  variant="outline"
                  size="sm"
                  className="group-hover:bg-green-600 group-hover:text-white transition-all duration-300 bg-transparent relative overflow-hidden"
                  style={{
                    boxShadow: `0 0 10px rgba(34, 197, 94, 0.3)`,
                  }}
                >
                  <div
                    className="absolute -inset-1 rounded blur opacity-0 group-hover:opacity-30 transition-opacity duration-300"
                    style={{
                      background: `linear-gradient(45deg, rgba(34, 197, 94, 0.6), rgba(34, 197, 94, 0.3))`,
                    }}
                  ></div>
                  <span className="relative">Learn More</span>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-all duration-500 border-0 shadow-lg group hover:-translate-y-2 animate-slide-up-delay-2">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Server className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl">System Integration</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="text-base mb-4">
                  ERP/CRM integrations, API development, and enterprise system architecture for complex business needs.
                </CardDescription>
                <Button
                  variant="outline"
                  size="sm"
                  className="group-hover:bg-purple-600 group-hover:text-white transition-all duration-300 bg-transparent relative overflow-hidden"
                  style={{
                    boxShadow: `0 0 10px rgba(147, 51, 234, 0.3)`,
                  }}
                >
                  <div
                    className="absolute -inset-1 rounded blur opacity-0 group-hover:opacity-30 transition-opacity duration-300"
                    style={{
                      background: `linear-gradient(45deg, rgba(147, 51, 234, 0.6), rgba(147, 51, 234, 0.3))`,
                    }}
                  ></div>
                  <span className="relative">Learn More</span>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Enhanced About Me Section */}
      <section id="about" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900 animate-fade-in">About Me</h2>
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-center">
              <div className="animate-slide-right">
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  I'm a senior .NET developer with 9+ years of experience delivering enterprise-grade web applications
                  and cloud solutions across government and private sectors. I specialize in cloud-native development
                  and system integration, with deep expertise in C#, .NET Core/5+, ASP.NET MVC, RESTful APIs, and the
                  Microsoft Azure ecosystem.
                </p>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  My solutions are built using Azure App Services, Azure Functions, API Management, Logic Apps, Cosmos
                  DB, Azure SQL, Key Vault, Storage, and Service Bus—combined with Azure DevOps to streamline
                  deployments and automation. I've led full-stack and backend development for complex projects involving
                  ERP/CRM integrations, dynamic websites, and high-availability platforms.
                </p>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  I thrive in cross-functional teams, bringing strong problem-solving skills and a hands-on approach to
                  software architecture, cloud modernization, and continuous delivery.
                </p>
                <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                  Outside of coding, I'm passionate about extreme sports—whether hiking, biking, or driving, I enjoy
                  pushing my limits and exploring new challenges.
                </p>

                {/* Tech Stack Badges */}
                <div className="flex flex-wrap gap-3 mb-6">
                  <Badge variant="secondary" className="text-blue-600 bg-blue-50 hover:bg-blue-100 transition-colors">
                    <Code className="w-3 h-3 mr-1" />
                    C# / .NET Core
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="text-green-600 bg-green-50 hover:bg-green-100 transition-colors"
                  >
                    <Cloud className="w-3 h-3 mr-1" />
                    Microsoft Azure
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="text-purple-600 bg-purple-50 hover:bg-purple-100 transition-colors"
                  >
                    <Database className="w-3 h-3 mr-1" />
                    SQL Server / Cosmos DB
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="text-orange-600 bg-orange-50 hover:bg-orange-100 transition-colors"
                  >
                    <Server className="w-3 h-3 mr-1" />
                    DevOps / CI/CD
                  </Badge>
                </div>

                {/* Hobbies */}
                <div className="flex items-center gap-6 text-gray-600">
                  <div className="flex items-center gap-2">
                    <Mountain className="h-5 w-5 text-green-600" />
                    <span className="text-sm">Hiking</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Bike className="h-5 w-5 text-blue-600" />
                    <span className="text-sm">Biking</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Car className="h-5 w-5 text-red-600" />
                    <span className="text-sm">Driving</span>
                  </div>
                </div>
              </div>

              <div className="relative animate-slide-left">
                <div className="relative w-full max-w-md mx-auto">
                  {/* Animated neon glow effect around the image */}
                  <div
                    className="absolute -inset-4 rounded-lg blur-lg opacity-30 animate-pulse"
                    style={{
                      background: `linear-gradient(45deg, rgba(59, 130, 246, 0.4), rgba(147, 51, 234, 0.4), rgba(34, 197, 94, 0.4))`,
                    }}
                  ></div>
                  <Image
                    src="/images/gesi-profile.jpg"
                    alt="Gesi Kadiu - Senior .NET Developer"
                    width={400}
                    height={500}
                    className="rounded-lg shadow-2xl relative z-10 w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
                    style={{
                      boxShadow: `
                        0 0 20px rgba(59, 130, 246, 0.3),
                        0 0 40px rgba(59, 130, 246, 0.1),
                        0 25px 50px -12px rgba(0, 0, 0, 0.25)
                      `,
                    }}
                  />

                  {/* Floating tech icons */}
                  <div className="absolute -top-6 -right-6 bg-blue-500 text-white rounded-full p-3 shadow-lg animate-bounce-slow">
                    <Code className="h-5 w-5" />
                  </div>
                  <div className="absolute -bottom-6 -left-6 bg-green-500 text-white rounded-full p-3 shadow-lg animate-bounce-slow-delay">
                    <Cloud className="h-5 w-5" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900 animate-fade-in">
              Experience
            </h2>
            <div className="relative">
              {/* Animated Timeline line */}
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 to-purple-600 transform md:-translate-x-0.5"></div>

              {/* Timeline items */}
              <div className="space-y-12">
                <div className="relative flex items-center md:justify-center animate-slide-right">
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-blue-600 rounded-full transform md:-translate-x-2 animate-pulse"></div>
                  <div className="ml-12 md:ml-0 md:w-1/2 md:pr-8">
                    <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                      <CardHeader>
                        <div className="flex items-center gap-2 mb-2">
                          <Calendar className="h-4 w-4 text-blue-600" />
                          <span className="text-sm text-blue-600 font-medium">2015 - Present</span>
                        </div>
                        <CardTitle>Senior .NET Developer</CardTitle>
                        <CardDescription>Enterprise Solutions</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-700">
                          Leading full-stack development of enterprise applications using .NET Core, Azure cloud
                          services, and modern development practices. Specialized in system integration and cloud
                          modernization.
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                <div className="relative flex items-center md:justify-center animate-slide-left">
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-green-600 rounded-full transform md:-translate-x-2 animate-pulse"></div>
                  <div className="ml-12 md:ml-0 md:w-1/2 md:pl-8 md:ml-auto">
                    <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                      <CardHeader>
                        <div className="flex items-center gap-2 mb-2">
                          <Calendar className="h-4 w-4 text-green-600" />
                          <span className="text-sm text-green-600 font-medium">2018 - Present</span>
                        </div>
                        <CardTitle>Azure Solutions Architect</CardTitle>
                        <CardDescription>Cloud Infrastructure</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-700">
                          Designing and implementing scalable cloud solutions using Azure services. Focus on DevOps,
                          automation, and high-availability architectures for mission-critical applications.
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                <div className="relative flex items-center md:justify-center animate-slide-right">
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-purple-600 rounded-full transform md:-translate-x-2 animate-pulse"></div>
                  <div className="ml-12 md:ml-0 md:w-1/2 md:pr-8">
                    <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                      <CardHeader>
                        <div className="flex items-center gap-2 mb-2">
                          <Calendar className="h-4 w-4 text-purple-600" />
                          <span className="text-sm text-purple-600 font-medium">2020 - Present</span>
                        </div>
                        <CardTitle>Technical Lead</CardTitle>
                        <CardDescription>Cross-functional Teams</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-700">
                          Leading development teams in agile environments, mentoring junior developers, and driving
                          technical decisions for complex enterprise projects and system integrations.
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Certifications Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900 animate-fade-in">
              🛡️ Certifications & Credentials
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="text-center hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-slide-up">
                <CardHeader>
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 hover:bg-blue-200 transition-colors">
                    <Cloud className="h-8 w-8 text-blue-600" />
                  </div>
                  <CardTitle className="text-lg">Azure Solutions Architect Expert</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>Microsoft Certified</CardDescription>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-slide-up-delay">
                <CardHeader>
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 hover:bg-green-200 transition-colors">
                    <Server className="h-8 w-8 text-green-600" />
                  </div>
                  <CardTitle className="text-lg">Azure Administrator Associate</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>Microsoft Certified</CardDescription>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-slide-up-delay-2">
                <CardHeader>
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 hover:bg-purple-200 transition-colors">
                    <Code className="h-8 w-8 text-purple-600" />
                  </div>
                  <CardTitle className="text-lg">Azure Developer Associate</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>Microsoft Certified</CardDescription>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-slide-up">
                <CardHeader>
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4 hover:bg-orange-200 transition-colors">
                    <Cloud className="h-8 w-8 text-orange-600" />
                  </div>
                  <CardTitle className="text-lg">AWS Solutions Architect</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>Amazon Web Services</CardDescription>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-slide-up-delay">
                <CardHeader>
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 hover:bg-red-200 transition-colors">
                    <Briefcase className="h-8 w-8 text-red-600" />
                  </div>
                  <CardTitle className="text-lg">MCSA: Web Applications</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>Microsoft Certified</CardDescription>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-slide-up-delay-2">
                <CardHeader>
                  <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4 hover:bg-indigo-200 transition-colors">
                    <Zap className="h-8 w-8 text-indigo-600" />
                  </div>
                  <CardTitle className="text-lg">Continuous Learning</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>Latest Technologies & Best Practices</CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-16 md:py-24 bg-gradient-to-br from-blue-600 via-blue-700 to-purple-800 text-white"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 animate-fade-in">Let's Build Something Amazing</h2>
            <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto animate-fade-in-delay">
              Ready to discuss your next .NET project or Azure cloud solution? I'm here to help bring your ideas to life
              with enterprise-grade development and architecture.
            </p>

            <div className="space-y-6 animate-fade-in-delay-2">
              <h3 className="text-2xl font-semibold mb-6">Connect With Me</h3>
              <Link
                href="https://www.linkedin.com/in/gesikadiu/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block"
              >
                <Button
                  size="lg"
                  variant="secondary"
                  className="text-blue-600 hover:text-blue-700 px-8 py-4 text-lg font-semibold min-w-[200px] h-14 relative overflow-hidden group"
                  style={{
                    boxShadow: `
                      0 0 20px rgba(255, 255, 255, 0.4),
                      0 0 40px rgba(255, 255, 255, 0.2)
                    `,
                  }}
                >
                  <div
                    className="absolute -inset-2 rounded-lg blur opacity-30 group-hover:opacity-60 transition-opacity duration-300"
                    style={{
                      background: `linear-gradient(45deg, rgba(255, 255, 255, 0.6), rgba(59, 130, 246, 0.4))`,
                    }}
                  ></div>
                  <div className="relative flex items-center">
                    <Linkedin className="mr-3 h-6 w-6" />
                    Connect on LinkedIn
                  </div>
                </Button>
              </Link>
              <p className="text-blue-100 text-sm mt-4">
                Let's discuss .NET development, Azure solutions, and technology innovations
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <p className="text-gray-400">© {new Date().getFullYear()} Gesi Kadiu. All rights reserved.</p>
            <p className="text-gray-400 text-sm mt-2">
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent font-medium">
                Senior .NET Developer
              </span>{" "}
              & Azure Solutions Architect
            </p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes bounce-slow-delay {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes wave {
          0% { transform: translateX(0); }
          100% { transform: translateX(-100px); }
        }
        
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slide-right {
          from { opacity: 0; transform: translateX(-30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        @keyframes slide-left {
          from { opacity: 0; transform: translateX(30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        .animate-spin-slow { animation: spin-slow 8s linear infinite; }
        .animate-bounce-slow { animation: bounce-slow 3s ease-in-out infinite; }
        .animate-bounce-slow-delay { animation: bounce-slow-delay 3s ease-in-out infinite 0.5s; }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-wave { animation: wave 10s ease-in-out infinite; }
        .animate-fade-in { animation: fade-in 1s ease-out; }
        .animate-fade-in-delay { animation: fade-in 1s ease-out 0.3s both; }
        .animate-fade-in-delay-2 { animation: fade-in 1s ease-out 0.6s both; }
        .animate-slide-up { animation: slide-up 0.8s ease-out; }
        .animate-slide-up-delay { animation: slide-up 0.8s ease-out 0.2s both; }
        .animate-slide-up-delay-2 { animation: slide-up 0.8s ease-out 0.4s both; }
        .animate-slide-right { animation: slide-right 0.8s ease-out; }
        .animate-slide-left { animation: slide-left 0.8s ease-out; }
      `}</style>
    </div>
  )
}
