"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Particles } from "@/components/ui/particles"
import {
  QrCode,
  Shield,
  Users,
  Building2,
  ArrowRight,
  Zap,
  Globe,
  BarChart3,
  Smartphone,
  Lock,
  Sparkles,
  TrendingUp,
  Star,
  Menu,
  X,
  CheckCircle,
  Play,
} from "lucide-react"

export default function HomePage() {
  const [isVisible, setIsVisible] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    setIsVisible(true)

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])
// --------------------------------------------------------------

  const personalFeatures = [
    {
      icon: QrCode,
      title: "Personal QR Profile",
      description: "Create your professional digital identity with a custom QR code",
    },
    {
      icon: Smartphone,
      title: "Mobile Optimized",
      description: "Perfect viewing experience on all devices and screen sizes",
    },
    {
      icon: Shield,
      title: "Privacy Control",
      description: "Control who can access your information with approval requests",
    },
    {
      icon: Globe,
      title: "Global Access",
      description: "Share your profile instantly with anyone, anywhere in the world",
    },
  ]

  const businessFeatures = [
    {
      icon: Users,
      title: "Team Management",
      description: "Manage unlimited employees and their professional QR profiles",
    },
    {
      icon: BarChart3,
      title: "Analytics Dashboard",
      description: "Track profile views, engagement, and networking insights",
    },
    {
      icon: Building2,
      title: "Brand Customization",
      description: "Customize QR codes with your company branding and colors",
    },
    {
      icon: Zap,
      title: "Bulk Operations",
      description: "Generate and manage hundreds of QR codes with ease",
    },
  ]

  const personalPlans = [
    {
      name: "Free",
      price: "₹0",
      period: "forever",
      description: "Perfect for individuals getting started",
      features: ["1 QR Profile", "Basic Customization", "Mobile Responsive", "Email Support"],
      popular: false,
      cta: "Get Started Free",
      href: "/register",
    },
    {
      name: "Pro",
      price: "₹299",
      period: "month",
      description: "Advanced features for professionals",
      features: ["Unlimited QR Profiles", "Advanced Analytics", "Custom Branding", "Priority Support", "API Access"],
      popular: true,
      cta: "Start Pro Trial",
      href: "/register?plan=pro",
    },
  ]

  const businessPlans = [
    {
      name: "Startup",
      price: "₹999",
      period: "month",
      description: "Perfect for small teams",
      features: ["Up to 25 Employees", "Team Analytics", "Basic Branding", "Email Support"],
      popular: false,
      cta: "Start Free Trial",
      href: "/corporate/register?plan=startup",
    },
    {
      name: "Business",
      price: "₹2,999",
      period: "month",
      description: "Ideal for growing companies",
      features: ["Up to 100 Employees", "Advanced Analytics", "Full Branding", "Priority Support", "API Integration"],
      popular: true,
      cta: "Start Free Trial",
      href: "/corporate/register?plan=business",
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "contact us",
      description: "For large organizations",
      features: ["Unlimited Employees", "Custom Features", "Dedicated Support", "On-premise Option", "SLA Guarantee"],
      popular: false,
      cta: "Contact Sales",
      href: "/contact",
    },
  ]
  // --------------------------------------------------------------
  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Particles Background */}
      <Particles quantity={0} />

      {/* Header with Blur Effect */}
      <header
        className={`fixed top-5 left-1/2 transform -translate-x-1/2 z-50 w-[94%] max-w-7xl rounded-full px-8 py-1 transition-all hover:shadow-glow-lg 
 duration-300 ${
          isScrolled
            ? "bg-black/80 backdrop-blur-md border border-white/10"
            : "bg-black/60 backdrop-blur-sm border border-white/5"
        }`}
      >


        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          {/* <div
            className={`flex items-center space-x-3 transition-all duration-1000 ${isVisible ? "animate-slide-up" : "opacity-0"}`}
          >
            <div className="bg-gradient-blue p-3 rounded-xl shadow-glow animate-pulse-glow">
              <QrCode className="h-7 w-7 text-white" />
            </div>
            <div>
              <span className="text-2xl font-bold text-white">Pring</span>
              <p className="text-brand-blue text-sm font-medium">Professional Networking</p>
            </div>
          </div> */}
          <div
            className={`flex items-center space-x-3 transition-all duration-1000 ${isVisible ? "animate-slide-up" : "opacity-0"}`}
          >
            <img 
              src="/logo.png" 
              alt="Pring Logo" 
              className="h-12 w-auto object-contain"
            />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <nav className="flex items-center space-x-6">
              <Link href="#features" className="text-white/80 hover:text-white transition-colors">
                Features
              </Link>
              <Link href="#pricing" className="text-white/80 hover:text-white transition-colors">
                Pricing
              </Link>
              <Link href="#about" className="text-white/80 hover:text-white transition-colors">
                Shop
              </Link>
            </nav>

            <div className="flex items-center space-x-4">
              <Link href="/login">
                <Button className="b-style px-6 py-2.5 text-base font-semibold flex items-center justify-center rounded-full">
                  <span className="button-text">Personal Login</span>
                </Button>
              </Link>

              <Link href="/corporate/login">
                <Button className="b-style px-6 py-2.5 text-base font-semibold flex items-center justify-center rounded-full">
                  <span className="button-text">Corporate Login</span>
                </Button>
              </Link>

              <Link href="/register">
                <Button className="b-style px-6 py-2.5 text-base font-semibold flex items-center justify-center rounded-full">
                  <span className="button-text">Get Started</span>
                  <Sparkles className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white hover:bg-white/10"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-xl border-t border-white/10">
            <div className="container mx-auto px-4 py-6 space-y-4">
              <nav className="space-y-4">
                <Link href="#features" className="block text-white/80 hover:text-white transition-colors">
                  Features
                </Link>
                <Link href="#pricing" className="block text-white/80 hover:text-white transition-colors">
                  Pricing
                </Link>
                <Link href="#about" className="block text-white/80 hover:text-white transition-colors">
                  Shop
                </Link>
              </nav>
              <div className="space-y-3 pt-4 border-t border-white/10">
                <Link href="/login">
                  <Button className="b-style px-6 py-2.5 text-base font-semibold flex items-center justify-center rounded-full">
                    <span className="button-text">Personal Login</span>
                  </Button>
                </Link>

                <Link href="/corporate/login">
                  <Button className="b-style px-6 py-2.5 text-base font-semibold flex items-center justify-center rounded-full">
                    <span className="button-text">Corporate Login</span>
                  </Button>
                </Link>

                <Link href="/register">
                  <Button className="b-style px-6 py-2.5 text-base font-semibold flex items-center justify-center rounded-full">
                    <span className="button-text">Get Started</span>
                    <Sparkles className="h-4 w-4 ml-2" />
                  </Button>
                </Link>     
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative w-screen h-screen overflow-hidden">
        {/* Video Background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/bg_blue.mp4" type="video/mp4" />
        </video>

        {/* Dark Overlay for better text visibility */}
        <div className="absolute inset-0 bg-black/30" />

        {/* Large PRING Letters - Centered */}
        <div className="absolute top-[40%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex justify-center items-center gap-8 md:gap-16 lg:gap-24">
          {["P", "R", "I", "N", "G"].map((letter, index) => (
            <h1
              key={letter}
              className="text-6xl md:text-8xl lg:text-9xl font-bold text-white tracking-wider"
              style={{
                animationDelay: `${index * 0.1}s`,
                animation: "fadeInUp 1s ease-out forwards",
              }}
            >
              {letter}
            </h1>
          ))}
        </div>

        {/* Tagline - Positioned below center */}
        <div className="absolute top-[65%] left-1/2 transform -translate-x-1/2">
          <h2 className="text-xl md:text-2xl lg:text-3xl font-light text-white tracking-[0.2em] uppercase text-center">
            Future of Networking
          </h2>
        </div>

        {/* CTA Button - Positioned further below */}
        <div className="absolute top-[80%] left-1/2 transform -translate-x-1/2">
          <Link href="/register">
            <Button
              size="lg"
              className="b-style px-6 py-2.5 text-base font-semibold flex items-center justify-center rounded-full px-12 py-6 text-xl rounded-full transition-all duration-300 hover:scale-105 shadow-2xl"
            >
              Get Started
            </Button>
          </Link>
        </div>
      </section>

      {/* New Marketing Section */}
      <section className="relative z-10 w-full min-h-screen bg-gradient-to-b from-black to-gray-900 flex items-center justify-center py-20">
        <div className="container mx-auto px-4 text-center">
          <div className={`transition-all duration-1000 ${isVisible ? "animate-fade-in" : "opacity-0"}`}>
            {/* Main Headline */}
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-gray-400 mb-8 leading-tight">
              Ditch the paper and upgrade your
              <br />
              networking with Pring!
            </h1>

            {/* Subheadline */}
            <p className="text-2xl md:text-3xl lg:text-4xl font-medium text-gray-500 mb-12 leading-relaxed">
              Tap, scan, and share your contact details in
              <br />
              seconds{" "}
              <span className="inline-flex items-center gap-1">
                {[...Array(6)].map((_, i) => (
                  <span
                    key={i}
                    className="inline-block w-8 h-8 md:w-12 md:h-12 rounded-full border-2 border-white bg-blue-900"
                    style={{
                      marginLeft: i > 0 ? "-12px" : "0",
                      zIndex: 6 - i,
                    }}
                  />
                ))}
              </span>{" "}
              anytime, anywhere.
            </p>

            {/* Features */}
            <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-white space-y-4">
              <p>Smart. Seamless. Eco-friendly.</p>
              <p>One Tap. One Scan.</p>
              <p>Unlimited Connections.</p>
            </div>
          </div>
        </div>
      </section>

<section className="relative z-10 w-full bg-black py-16">
  <div className="container mx-auto px-8">
    <div className={`transition-all duration-1000 ${isVisible ? "animate-fade-in" : "opacity-0"}`}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Column 1 */}
        <div className="flex flex-col">
          {/* Collage Image */}
          <div className="relative mb-8">
            <div className="relative overflow-hidden">
              <img 
                src="\one.png" 
                alt="Team Working" 
                className="w-full h-[300px] object-cover clip-arrow"
              />
            </div>
          </div>
          
          {/* Sustainability */}
          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 mb-6 hover:border-brand-blue transition-all duration-300">
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-2xl md:text-3xl font-bold text-white">Sustainability</h3>
              <div className="text-gray-600">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M7 17L17 7M17 7H7M17 7V17" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
            <p className="text-gray-500 text-sm uppercase tracking-wider">SAVE TREES, GO DIGITAL!</p>
          </div>

          {/* Connectivity */}
          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 hover:border-brand-blue transition-all duration-300">
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-2xl md:text-3xl font-bold text-white">Connectivity</h3>
              <div className="text-gray-600">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M7 17L17 7M17 7H7M17 7V17" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
            <p className="text-gray-500 text-sm uppercase tracking-wider">MAKE SHARING EFFORTLESS AND FUN</p>
          </div>
        </div>

        {/* Column 2 */}
        <div className="flex flex-col">
          {/* What Drives us! */}
          <div className="text-white pt-4 mb-8">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              What<br />Drives us!
            </h2>
            <p className="text-base md:text-lg text-gray-400 leading-relaxed mb-6 max-w-xl">
              At Pring, we're driven by the idea that sharing should be smart, fast, and fun. We create sleek, tech-powered tools that help you connect effortlessly—with just a tap or scan.
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-white"></div>
              </div>
            </div>
          </div>

          {/* Innovation */}
          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 mb-6 hover:border-brand-blue transition-all duration-300">
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-2xl md:text-3xl font-bold text-white">Innovation</h3>
              <div className="text-gray-600">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M7 17L17 7M17 7H7M17 7V17" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
            <p className="text-gray-500 text-sm uppercase tracking-wider">CUTTING-EDGE TECH FOR SEAMLESS NETWORKING</p>
          </div>

          {/* Convenience */}
          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 hover:border-brand-blue transition-all duration-300">
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-2xl md:text-3xl font-bold text-white">Convenience</h3>
              <div className="text-gray-600">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M7 17L17 7M17 7H7M17 7V17" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
            <p className="text-gray-500 text-sm uppercase tracking-wider">SEAMLESS USER EXPERIENCE</p>
          </div>
        </div>

        {/* Column 3 (Image) */}
        <div className="hidden lg:block">
          <img 
            src="\two.png" 
            alt="Team Discussion" 
            className="w-full h-full object-cover rounded-md"
          />
        </div>
      </div>
    </div>
  </div>
</section>

     <section className="relative z-10 py-20 min-h-[500px] flex items-center justify-center"> {/* Increased padding and added min-h for better visibility of the background */}
  <div className="absolute inset-0">
    <img 
      src="\ready.png" 
      alt="Background" 
      className="w-full h-full object-cover opacity-30" // Changed back to object-cover and added object-position
      style={{ objectPosition: 'bottom center' }} 
    />
    {/* <div className="absolute inset-0 bg-black/60"></div> Retained optional overlay for better text readability */}
  </div>
  <div className="container mx-auto px-4 text-center relative z-20">
    <div className={`transition-all duration-1000 delay-1100 ${isVisible ? "animate-scale-in" : "opacity-0"}`}>
      <h2 className="text-2xl md:text-3xl font-bold mb-6 text-white">
        Ready to Transform Your Professional Networking?
      </h2>
      <p className="text-lg md:text-1xl mb-12 text-blue-100 max-w-4xl mx-auto">
        Join thousands of professionals and companies who trust Pring for secure, efficient networking with
        cutting-edge technology and secure payment processing.
      </p>
      <div className="flex flex-col sm:flex-row gap-6 justify-center">
        <Link href="/register">
          <Button
            size="lg"
            className="b-style px-10 py-4 text-lg flex items-center justify-center rounded-full"
          >
            <Users className="h-6 w-6 mr-3" />
            <span className="button-text">Start Personal Account</span>
          </Button>
        </Link>
        <Link href="/corporate/register">
          <Button
            size="lg"
            className="b-style px-10 py-4 text-lg flex items-center justify-center rounded-full"
          >
            <Building2 className="h-6 w-6 mr-3" />
            <span className="button-text">Try Corporate Free</span>
            <Sparkles className="h-5 w-5 ml-2" />
          </Button>
        </Link>
      </div>
    </div>
  </div>
</section>



      {/* Features Section */}
      <section id="features" className="relative z-10 container mx-auto px-4 py-20">
        <div className={`transition-all duration-1000 delay-700 ${isVisible ? "animate-slide-up" : "opacity-0"}`}>
          <h2 className="text-2xl md:text-3xl font-bold text-center text-white mb-16">
            Choose Your <span className="text-brand-blue">Solution</span>
          </h2>

          <div className="grid lg:grid-cols-2 gap-5 mb-20">
            {/* Personal Features */}
            <div className="space-y-8">
              <div className="text-center">
                <div className="bg-black border-2 border-brand-blue p-6 rounded-2xl w-fit mx-auto mb-6 shadow-glow animate-float">
                  <Users className="h-8 w-8 text-brand-blue" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Personal Profiles</h3>
                <p className="text-white/70 mb-8 text-sm">Perfect for individuals, freelancers, and professionals</p>
              </div>

              <div className="space-y-6 max-w-md mx-auto">
                {[
                  {
                    icon: Shield,
                    title: "Secure Access Control",
                    desc: "Approval-based sharing with 24-hour access windows",
                  },
                  {
                    icon: QrCode,
                    title: "Permanent QR Code",
                    desc: "Never changes, even when you update your information",
                  },
                  { icon: BarChart3, title: "Personal Analytics", desc: "Track who views your profile and when" },
                  { icon: Smartphone, title: "Mobile Optimized", desc: "Perfect experience on all devices" },
                ].map((feature, index) => (
                  <Card
                    key={index}
                    className="bg-white/5 border-white/10 hover:border-brand-blue transition-all duration-300 hover-lift glass backdrop-blur-lg w-full"
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-3">
                        <div className="bg-black border border-brand-blue p-2 rounded-lg shadow-glow">
                          <feature.icon className="h-3 w-3 text-brand-blue" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-white text-base">{feature.title}</h4>
                          <p className="text-white/70 mt-2 text-sm">{feature.desc}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Link href="/register" className="flex justify-center">
                <Button className="b-style px-8 py-4 text-lg transition-all duration-300 rounded-full">
                  <span className="button-text">Create Personal Profile</span>
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </Link>


            </div>

            {/* Corporate Features */}
            <div className="space-y-8">
              <div className="text-center">
                <div className="bg-black border-2 border-brand-blue p-6 rounded-2xl w-fit mx-auto mb-6 shadow-glow animate-float">
                  <Building2 className="h-8 w-8 text-brand-blue" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Corporate Portal</h3>
                <p className="text-white/70 mb-8 text-sm">Complete solution for teams and organizations</p>
              </div>

              <div className="space-y-6 max-w-md mx-auto">
                {[
                  {
                    icon: Users,
                    title: "Bulk Employee Management",
                    desc: "Add, manage, and generate QR codes for entire teams",
                  },
                  { icon: QrCode, title: "Custom Branding", desc: "Company colors, logos, and branded QR codes" },
                  { icon: BarChart3, title: "Advanced Analytics", desc: "Real-time dashboards and detailed reporting" },
                  { icon: Globe, title: "Payment Gateway", desc: "Secure payments with multiple options" },
                ].map((feature, index) => (
                  <Card
                    key={index}
                    className="bg-white/5 border-white/10 hover:border-brand-blue transition-all duration-300 hover-lift glass backdrop-blur-lg w-full"
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-3">
                        <div className="bg-black border border-brand-blue p-2 rounded-lg shadow-glow">
                          <feature.icon className="h-3 w-3 text-brand-blue" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-white text-base">{feature.title}</h4>
                          <p className="text-white/70 mt-2 text-sm">{feature.desc}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Link href="/corporate/register" className="flex justify-center">
                <Button className="b-style px-8 py-4 text-lg transition-all duration-300 rounded-full">
                  <span className="button-text">Start Corporate Trial</span>
                  <Zap className="h-5 w-5 ml-2" />
                </Button>
              </Link>


            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative z-10 backdrop-blur-lg py-20">
        <div className="container mx-auto px-4">
          <div className={`transition-all duration-1000 delay-900 ${isVisible ? "animate-slide-up" : "opacity-0"}`}>
            <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-16">
              Simple, <span className="text-brand-blue">Transparent</span> Pricing
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
              {[
                {
                  name: "Personal",
                  price: "Free",
                  desc: "Perfect for individuals",
                  features: ["1 Personal Profile", "Secure QR Code", "Access Control", "Basic Analytics"],
                  cta: "Get Started",
                  href: "/register",
                  popular: false,
                  gradient: "from-brand-blue to-brand-blue-dark",
                },
                {
                  name: "Corporate Free",
                  price: "Free",
                  desc: "Small teams",
                  features: ["5 Employees", "50 QR Codes", "Basic Branding", "Email Support"],
                  cta: "Start Free",
                  href: "/corporate/register",
                  popular: false,
                  gradient: "from-brand-blue to-brand-blue-dark",
                },
                {
                  name: "Corporate Basic",
                  price: "₹2,499",
                  desc: "per month",
                  features: [
                    "25 Employees",
                    "250 QR Codes",
                    "Custom Branding",
                    "Analytics Dashboard",
                    "Payment Gateway",
                  ],
                  cta: "Choose Basic",
                  href: "/corporate/register",
                  popular: true,
                  gradient: "from-brand-blue to-black",
                },
                {
                  name: "Corporate Premium",
                  price: "₹7,999",
                  desc: "per month",
                  features: ["100 Employees", "1000 QR Codes", "Advanced Analytics", "API Access", "Priority Support"],
                  cta: "Choose Premium",
                  href: "/corporate/register",
                  popular: false,
                  gradient: "from-black to-brand-blue",
                },
              ].map((plan, index) => (
                <Card
                  key={index}
                  className={`relative bg-white/5 border-2 transition-all duration-300 hover-lift glass backdrop-blur-lg ${
                    plan.popular ? "border-brand-blue shadow-glow scale-105" : "border-white/10 hover:border-brand-blue"
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <div className="b-style px-6 py-2 rounded-full text-white font-medium shadow-glow">
                        Most Popular
                      </div>
                    </div>
                  )}
                  <CardHeader className="text-center pb-8">
                    <CardTitle className="text-white text-xl">{plan.name}</CardTitle>
                    <div className="text-4xl font-bold text-brand-blue">{plan.price}</div>
                    <CardDescription className="text-white/70">{plan.desc}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {plan.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-3">
                        <div className="bg-brand-blue rounded-full p-1">
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                        <span className="text-white text-sm">{feature}</span>
                      </div>
                    ))}
                    <Link href={plan.href}>
                      <Button
                        className={`b-style w-full mt-6 py-3 transition-all duration-300 hover-lift rounded-full`}
                      >
                        <span className="button-text">{plan.cta}</span>
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Image Gallery Section */}
      {/* <section className="relative z-10 container mx-auto px-4 py-20">
        <div className={`transition-all duration-1000 delay-1000 ${isVisible ? "animate-slide-up" : "opacity-0"}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-16">
            See Pring in <span className="text-brand-blue">Action</span>
          </h2>

          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            
            {[1, 2, 3, 4, 5, 6].map((index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 hover:border-brand-blue transition-all duration-300 hover-lift glass"
              >
                <div className="aspect-video bg-gradient-to-br from-brand-blue/20 to-black rounded-xl mb-4 flex items-center justify-center">
                  <div className="text-center">
                    <QrCode className="h-12 w-12 text-brand-blue mx-auto mb-2" />
                    <p className="text-white/60 text-sm">Image {index}</p>
                  </div>
                </div>
                <h3 className="text-white font-semibold mb-2">Feature Showcase {index}</h3>
                <p className="text-white/70 text-sm">Placeholder for client-provided image and description</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-white/60 text-lg">Ready to integrate your custom images and showcase content</p>
          </div>
        </div>
      </section> */}

      {/* CTA Section */}
      {/* <section className="relative z-10  py-20">
        <div className="container mx-auto px-4 text-center">
          <div className={`transition-all duration-1000 delay-1100 ${isVisible ? "animate-scale-in" : "opacity-0"}`}>
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-white">
              Ready to Transform Your Professional Networking?
            </h2>
            <p className="text-lg md:text-1xl mb-12 text-blue-100 max-w-4xl mx-auto">
              Join thousands of professionals and companies who trust Pring for secure, efficient networking with
              cutting-edge technology and secure payment processing.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link href="/register">
                <Button
                  size="lg"
                  className="b-style px-10 py-4 text-lg flex items-center justify-center rounded-full"
                >
                  <Users className="h-6 w-6 mr-3" />
                  <span className="button-text">Start Personal Account</span>
                </Button>
              </Link>
              <Link href="/corporate/register">
                <Button
                  size="lg"
                  className="b-style px-10 py-4 text-lg flex items-center justify-center rounded-full"
                >
                  <Building2 className="h-6 w-6 mr-3" />
                  <span className="button-text">Try Corporate Free</span>
                  <Sparkles className="h-5 w-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section> */}


      <section className="relative z-10 w-full bg-black py-16">
  <div className="container mx-auto px-8">
    {/* Featured Services Header */}
    <div className="flex justify-between items-center mb-12">
      <div>
        <p className="text-sm uppercase text-gray-500 mb-2">Our Specialize</p>
        <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
          FEATURED <span className="text-gray-600">SERVICES.</span>
        </h2>
      </div>
      <div className="flex space-x-4">
        <button className="p-3 border border-gray-700 rounded-full text-white hover:bg-gray-700 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h17" />
          </svg>
        </button>
        <button className="p-3 border border-gray-700 rounded-full text-white hover:bg-gray-700 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </button>
      </div>
    </div>

    {/* Scroll Indicator (as seen in SS) */}
    <div className="flex justify-center mb-12">
      <div className="w-8 h-8 rounded-full border border-gray-700 flex items-center justify-center">
        <div className="w-2 h-2 rounded-full bg-gray-700"></div>
      </div>
    </div>

    {/* Service Cards */}
    <div className="grid md:grid-cols-3 gap-8 mb-20">
      {/* Digital Product Card */}
      <div className="border border-gray-800 rounded-lg p-8 flex flex-col justify-between hover:border-blue-500 transition-colors duration-300">
        <div>
          <div className="mb-6">
            {/* Placeholder for SVG Icon */}
            <svg className="w-12 h-12 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-white mb-3">Digital Product</h3>
          <p className="text-gray-400 text-sm mb-6">
            Sleek, scannable, and always up to date—Pring's digital tools are made to impress.
          </p>
        </div>
        <a href="#" className="flex items-center text-blue-500 hover:text-blue-400 transition-colors text-sm font-medium">
          READ MORE
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4 ml-2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </a>
      </div>

      {/* Communication Card */}
      <div className="border border-blue-500 rounded-lg p-8 flex flex-col justify-between shadow-lg shadow-blue-500/20"> {/* Highlighted card as in SS */}
        <div>
          <div className="mb-6">
            {/* Placeholder for SVG Icon */}
            <svg className="w-12 h-12 text-blue-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="7" width="20" height="15" rx="2" ry="2"></rect>
              <polyline points="17 2 12 7 7 2"></polyline>
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-white mb-3">Communication</h3>
          <p className="text-gray-400 text-sm mb-6">
            Share your world in seconds with tap-and-scan simplicity that speaks volumes
          </p>
        </div>
        <a href="#" className="flex items-center text-blue-500 hover:text-blue-400 transition-colors text-sm font-medium">
          READ MORE
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4 ml-2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </a>
      </div>

      {/* Representers Card */}
      <div className="border border-gray-800 rounded-lg p-8 flex flex-col justify-between hover:border-blue-500 transition-colors duration-300">
        <div>
          <div className="mb-6">
            {/* Placeholder for SVG Icon */}
            <svg className="w-12 h-12 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8h1a4 4 0 0 1 0 8h-1"></path>
              <path d="M2 8h16v4H2V8z"></path>
              <path d="M6 12v9"></path>
              <path d="M3 17V3"></path>
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-white mb-3">Representers</h3>
          <p className="text-gray-400 text-sm mb-6">
            From cards to keychains, every Pring product represents you—smart, sharp and unforgettable.
          </p>
        </div>
        <a href="#" className="flex items-center text-blue-500 hover:text-blue-400 transition-colors text-sm font-medium">
          READ MORE
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4 ml-2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </a>
      </div>
    </div>

    {/* Companies We Work With */}
    <div className="text-center mb-16">
      <h2 className="text-3xl font-bold text-white mb-10">
        We’re proud to work with <br />a diverse range of companies.
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center justify-items-center mb-12">
        {/* Company Logos - Placeholders */}
        <img src="/terra-logo.png" alt="Terra Logo" className="h-8 md:h-10 opacity-70 hover:opacity-100 transition-opacity" />
        <img src="/hues-logo.png" alt="Hues Logo" className="h-8 md:h-10 opacity-70 hover:opacity-100 transition-opacity" />
        <img src="/ther-logo.png" alt="Ther Logo" className="h-8 md:h-10 opacity-70 hover:opacity-100 transition-opacity" />
        <img src="/rise-logo.png" alt="Rise Logo" className="h-8 md:h-10 opacity-70 hover:opacity-100 transition-opacity" />
        <img src="/hitech-logo.png" alt="Hitech Logo" className="h-8 md:h-10 opacity-70 hover:opacity-100 transition-opacity" />
      </div>
      <button className="bg-gray-800 text-white text-sm px-6 py-3 rounded-full hover:bg-gray-700 transition-colors">
        More than 200+ companies trusted us worldwide
      </button>
    </div>

    {/* Latest News Header */}
    <div className="flex justify-between items-center pt-16">
      <div>
        <p className="text-sm uppercase text-gray-500 mb-2">Our Products</p>
        <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
          LATEST <span className="text-gray-600">NEWS.</span>
        </h2>
      </div>
      <a href="#" className="text-white border border-gray-700 px-6 py-3 rounded-full hover:bg-gray-700 transition-colors">
        VIEW ALL
      </a>
    </div>
  </div>
</section>

      {/* Footer */}
      <footer className="relative z-10 bg-black border-t border-white/10 py-12">
        <div className="container mx-auto px-4 text-center">
          <div className={`transition-all duration-1000 delay-1300 ${isVisible ? "animate-slide-up" : "opacity-0"}`}>
            <div className="flex items-center justify-center space-x-3 mb-6">
              <div className={`flex items-center space-x-3 transition-all duration-1000 ${isVisible ? "animate-slide-up" : "opacity-0"}`}>
                <img
                  src="/logo.png"
                  alt="Pring Logo"
                  className="h-12 w-auto object-contain"
                />
          </div>
              
            </div>
            <p className="text-white/70 text-sm">
              © 2025 Pring. All rights reserved. Secure professional networking with payment gateway integration.
            </p>
            <div className="mt-6 flex justify-center space-x-6">
              <Link href="/privacy" className="text-brand-blue hover:text-brand-blue-light transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-brand-blue hover:text-brand-blue-light transition-colors">
                Terms of Service
              </Link>
              <Link href="/api-docs" className="text-brand-blue hover:text-brand-blue-light transition-colors">
                API Documentation
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
