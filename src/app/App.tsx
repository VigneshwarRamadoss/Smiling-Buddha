import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  Phone,
  Menu,
  X,
  MapPin,
  Clock,
  Star,
  ChevronRight,
  ArrowRight,
  Smile,
  ShieldCheck,
  Calendar,
  Users,
} from "lucide-react";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import { toast, Toaster } from "sonner";
import { useForm } from "react-hook-form";

// Content Assets
const HERO_BG =
  "https://images.unsplash.com/photo-1526080652727-5b77f74eacd2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHBhdGllbnQlMjBicmlnaHQlMjBzbWlsZXxlbnwxfHx8fDE3Nzc3MDQ0Njl8MA&ixlib=rb-4.1.0&q=80&w=1080";
const CLINIC_IMG =
  "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW50YWwlMjBjbGluaWN8ZW58MXx8fHwxNzc3NzA0NDcyfDA&ixlib=rb-4.1.0&q=80&w=1080";
const DOCTOR_IMG =
  "https://images.unsplash.com/photo-1659353888075-e6c1615fc0a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYWxlJTIwZG9jdG9yJTIwd2FybSUyMHNtaWxlfGVufDF8fHx8MTc3NzcwNDQ2OXww&ixlib=rb-4.1.0&q=80&w=1080";
const DOCTOR_FEMALE_IMG =
  "https://images.unsplash.com/photo-1659353887730-51c3c6b64264?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBmZW1hbGUlMjBkb2N0b3IlMjB3YXJtJTIwc21pbGV8ZW58MXx8fHwxNzc3NzA0NDY5fDA&ixlib=rb-4.1.0&q=80&w=1080";
const TEETH_IMG =
  "https://images.unsplash.com/photo-1677026010083-78ec7f1b84ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJmZWN0JTIwd2hpdGUlMjB0ZWV0aHxlbnwxfHx8fDE3Nzc3MDQ0NzV8MA&ixlib=rb-4.1.0&q=80&w=1080";

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () =>
      setIsScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll);
    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "About", href: "#why-us" },
    { name: "Reviews", href: "#reviews" },
    { name: "Contact", href: "#location" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${isScrolled ? "bg-white/85 backdrop-blur-md border-[#E2E0D8]" : "bg-transparent border-transparent"}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <Smile className="w-8 h-8 text-[#F97316]" />
          <span className="font-semibold text-xl tracking-tight text-[#18181B]">
            Smiling Buddha
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-[#18181B] hover:text-[#F97316] transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#book"
            className="bg-[#F4F2EB] text-[#27272A] px-5 py-2.5 rounded-[3px] text-sm font-medium hover:bg-[#E2E0D8] transition-colors"
          >
            Book Now
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className="w-6 h-6 text-[#18181B]" />
          ) : (
            <Menu className="w-6 h-6 text-[#18181B]" />
          )}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden absolute top-20 left-0 right-0 bg-white/85 backdrop-blur-2xl border-b border-[#E2E0D8] p-6 flex flex-col gap-6 shadow-2xl z-40 origin-top"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-lg font-bold text-[#18181B] hover:text-[#F97316] transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#book"
            onClick={() => setMobileMenuOpen(false)}
            className="bg-gradient-to-r from-[#FB923C] to-[#EC4899] text-white px-6 py-4 rounded-xl text-center font-bold shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            Book Now
          </a>
        </motion.div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section
      id="hero"
      className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden min-h-[90vh] flex items-center"
    >
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src={HERO_BG}
          alt="Happy patient"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FB923C]/80 via-[#EC4899]/60 to-[#6366F1]/50 mix-blend-multiply" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <div className="relative rounded-2xl border border-white/30 bg-white/20 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.1)] px-8 py-10 md:p-12 inline-block mb-6 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent pointer-events-none" />
            <div className="relative z-10">
              <span className="text-[12px] font-semibold tracking-[1.5px] uppercase text-white/90 mb-4 block drop-shadow-sm">
                Trusted by 500+ Patients in Chennai
              </span>
              <h1 className="text-5xl md:text-[80px] leading-tight font-bold tracking-[-0.05em] text-white mb-6 drop-shadow-md">
                A Smile You'll Be Proud Of
              </h1>
              <p className="text-white/90 text-base md:text-lg mb-8 max-w-lg font-medium drop-shadow-sm">
                Gentle, affordable dental care for the whole
                family — right in Chennai. No waiting, no
                worries.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#book"
                  className="bg-white text-[#18181B] px-8 py-4 rounded-xl font-semibold text-center hover:bg-white/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                >
                  Book Free Consultation
                </a>
                <a
                  href="tel:+910000000000"
                  className="bg-black/20 backdrop-blur-md text-white px-8 py-4 rounded-xl font-semibold text-center border border-white/30 hover:bg-black/30 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4" /> Call Us Now
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function TrustBar() {
  const items = [
    {
      text: "500+ Happy Patients",
      icon: (
        <Star className="w-4 h-4 fill-current text-[#F97316]" />
      ),
    },
    {
      text: "10+ Years Experience",
      icon: <Clock className="w-4 h-4" />,
    },
    {
      text: "Certified Dentists",
      icon: <ShieldCheck className="w-4 h-4" />,
    },
    {
      text: "Painless Treatments",
      icon: <Smile className="w-4 h-4" />,
    },
    {
      text: "Family Friendly",
      icon: <Users className="w-4 h-4" />,
    },
  ];

  return (
    <section
      id="trust"
      className="bg-[#F4F2EB] py-6 overflow-hidden border-b border-[#E2E0D8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 md:justify-between text-[12px] font-medium tracking-[1.2px] uppercase text-[#18181B]">
          {items.map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-2 whitespace-nowrap"
            >
              {item.icon}
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  const services = [
    {
      title: "Check-up & Cleaning",
      desc: "Routine examinations to keep your teeth healthy and bright.",
      icon: <Smile className="w-6 h-6 text-[#F97316]" />,
      color: "from-[#FB923C] to-[#F97316]",
    },
    {
      title: "Teeth Whitening",
      desc: "Professional whitening for a brighter, more confident smile.",
      icon: <Star className="w-6 h-6 text-[#EC4899]" />,
      color: "from-[#EC4899] to-[#D946EF]",
    },
    {
      title: "Braces & Aligners",
      desc: "Straighten your teeth with modern, invisible aligners.",
      icon: <ShieldCheck className="w-6 h-6 text-[#9333EA]" />,
      color: "from-[#9333EA] to-[#7C3AED]",
    },
    {
      title: "Root Canal",
      desc: "Painless treatments to save your natural teeth.",
      icon: <Phone className="w-6 h-6 text-[#FB923C]" />,
      color: "from-[#FB923C] to-[#F97316]",
    },
    {
      title: "Dental Implants",
      desc: "Permanent replacements for missing teeth.",
      icon: <Smile className="w-6 h-6 text-[#EC4899]" />,
      color: "from-[#EC4899] to-[#D946EF]",
    },
    {
      title: "Kids Dentistry",
      desc: "Gentle and friendly care for your little ones.",
      icon: <Users className="w-6 h-6 text-[#9333EA]" />,
      color: "from-[#9333EA] to-[#7C3AED]",
    },
  ];

  return (
    <section id="services" className="py-24 relative overflow-hidden bg-[#FAFAFA]">
      {/* Decorative Blobs */}
      <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-[#FB923C]/5 to-[#EC4899]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-0 right-0 translate-x-1/3 -translate-y-1/3 w-[500px] h-[500px] bg-gradient-to-tr from-[#6366F1]/5 to-[#9333EA]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <span className="text-[12px] font-bold tracking-[2px] uppercase text-transparent bg-clip-text bg-gradient-to-r from-[#FB923C] to-[#EC4899] block mb-3">
            Expert Dental Care
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#18181B] mb-6">
            Everything Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FB923C] via-[#EC4899] to-[#9333EA]">Smile Needs</span>
          </h2>
          <p className="text-[#18181B]/60 max-w-2xl mx-auto text-lg">
            Experience world-class dental treatments with a gentle touch, right here in the heart of Chennai.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/80 to-white/40 backdrop-blur-2xl rounded-[32px] border border-white shadow-[0_20px_50px_rgba(0,0,0,0.03)] group-hover:shadow-[0_25px_60px_rgba(0,0,0,0.06)] group-hover:-translate-y-2 transition-all duration-500" />
              
              <div className="relative p-10 h-full flex flex-col">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${s.color} bg-opacity-10 flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 transition-transform duration-500`}>
                  <div className="bg-white/90 p-3 rounded-xl shadow-inner">
                    {s.icon}
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-[#18181B] mb-4">
                  {s.title}
                </h3>
                <p className="text-[#18181B]/60 leading-relaxed mb-8 text-base">
                  {s.desc}
                </p>
                
                <div className="mt-auto pt-6 border-t border-[#E2E0D8]/50 flex justify-between items-center">
                  <a
                    href="#book"
                    className="text-[#18181B] font-bold text-sm flex items-center gap-2 group-hover:text-[#F97316] transition-colors"
                  >
                    Learn More <ArrowRight className="w-4 h-4" />
                  </a>
                  <div className="w-8 h-8 rounded-full bg-[#FAFAFA] border border-[#E2E0D8] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ChevronRight className="w-4 h-4 text-[#A1A1AA]" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  const reasons = [
    {
      title: "Gentle & Painless",
      desc: "We use the latest techniques so your visit is as comfortable as possible.",
      icon: <Smile className="w-6 h-6 text-[#F97316]" />,
    },
    {
      title: "Easy to Reach",
      desc: "Conveniently located in Chennai with parking and walk-in hours.",
      icon: <MapPin className="w-6 h-6 text-[#EC4899]" />,
    },
    {
      title: "Transparent Pricing",
      desc: "No surprises. We explain the cost before we begin any treatment.",
      icon: <ShieldCheck className="w-6 h-6 text-[#9333EA]" />,
    },
    {
      title: "Family-Friendly",
      desc: "We treat patients from age 5 to 85 — all under one roof.",
      icon: <Users className="w-6 h-6 text-[#6366F1]" />,
    },
  ];

  return (
    <section id="why-us" className="py-24 relative overflow-hidden bg-[#FAFAFA]">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-96 h-96 bg-gradient-to-br from-[#FB923C]/10 to-[#EC4899]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-96 h-96 bg-gradient-to-tr from-[#6366F1]/10 to-[#9333EA]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/3">
            <span className="text-[12px] font-bold tracking-[1.5px] uppercase text-transparent bg-clip-text bg-gradient-to-r from-[#FB923C] to-[#EC4899] block mb-3">
              Why Patients Choose Us
            </span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#18181B] mb-6 leading-tight">
              Dentistry That <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FB923C] via-[#EC4899] to-[#9333EA]">Puts You First</span>
            </h2>
            <p className="text-[#18181B]/70 text-base leading-relaxed mb-8">
              Going to the dentist shouldn't be stressful. We've
              built our clinic around your comfort, time, and
              trust, ensuring a premium experience from start to finish.
            </p>
            <a
              href="#book"
              className="bg-[#18181B] text-white px-8 py-4 rounded-xl font-semibold inline-block hover:bg-black transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Book a Visit
            </a>
          </div>

          <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
            {reasons.map((r, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#FB923C]/10 via-[#EC4899]/10 to-[#9333EA]/10 rounded-2xl blur-xl transition-all duration-500 group-hover:blur-2xl opacity-0 group-hover:opacity-100" />
                <div className="relative h-full bg-white/70 backdrop-blur-xl border border-white p-8 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1">
                  <div className="w-14 h-14 rounded-xl bg-white shadow-sm flex items-center justify-center mb-6 border border-[#E2E0D8]/50 group-hover:scale-110 transition-transform duration-300">
                    {r.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-[#18181B] mb-3">
                    {r.title}
                  </h3>
                  <p className="text-[#18181B]/70 text-[14px] leading-relaxed">
                    {r.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Team() {
  const doctors = [
    {
      name: "Dr. Priya Sharma",
      title: "BDS, MDS",
      bio: "With over 12 years of experience in cosmetic dentistry, Dr. Priya believes everyone deserves a smile they love.",
      tags: ["Cosmetic", "Implants"],
      img: DOCTOR_FEMALE_IMG,
      gradient: "from-[#FB923C] to-[#EC4899]",
    },
    {
      name: "Dr. Rahul Verma",
      title: "BDS",
      bio: "A specialist in painless root canals and family dentistry, making kids and adults feel right at home.",
      tags: ["Root Canals", "Family"],
      img: DOCTOR_IMG,
      gradient: "from-[#6366F1] to-[#9333EA]",
    },
  ];

  return (
    <section id="team" className="py-24 relative overflow-hidden bg-white">
      {/* Decorative Blobs */}
      <div className="absolute top-1/3 left-0 -translate-x-1/2 w-[500px] h-[500px] bg-[#FB923C]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 translate-x-1/2 w-[500px] h-[500px] bg-[#9333EA]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <span className="text-[12px] font-bold tracking-[2px] uppercase text-transparent bg-clip-text bg-gradient-to-r from-[#FB923C] to-[#EC4899] block mb-3">
            Our Experts
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#18181B] mb-6">
            Doctors Who <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FB923C] via-[#EC4899] to-[#9333EA]">Truly Listen</span>
          </h2>
          <p className="text-[#18181B]/60 max-w-2xl mx-auto text-lg">
            Meet the dedicated professionals committed to giving you the best dental care in Chennai.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-10">
          {doctors.map((doc, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="max-w-sm group"
            >
              <div className="relative p-10 bg-white/70 backdrop-blur-2xl border border-white rounded-[40px] shadow-[0_20px_50px_rgba(0,0,0,0.03)] group-hover:shadow-[0_30px_70px_rgba(0,0,0,0.07)] transition-all duration-500 group-hover:-translate-y-2">
                <div className="relative mb-8 flex justify-center">
                  <div className={`absolute -inset-2 bg-gradient-to-br ${doc.gradient} rounded-full opacity-20 blur-xl group-hover:opacity-40 transition-opacity`} />
                  <div className="relative w-48 h-48 rounded-full overflow-hidden border-4 border-white shadow-2xl">
                    <ImageWithFallback
                      src={doc.img}
                      alt={doc.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                </div>

                <div className="text-center">
                  <h3 className="text-2xl font-bold text-[#18181B] mb-1">
                    {doc.name}
                  </h3>
                  <span className={`text-[12px] font-bold tracking-[1.5px] uppercase bg-clip-text text-transparent bg-gradient-to-r ${doc.gradient} block mb-4`}>
                    {doc.title}
                  </span>
                  <p className="text-[#18181B]/60 text-sm leading-relaxed mb-8">
                    {doc.bio}
                  </p>
                  <div className="flex justify-center flex-wrap gap-2">
                    {doc.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-[#FAFAFA] border border-[#E2E0D8]/50 text-[#18181B]/70 text-[11px] px-4 py-1.5 rounded-full font-bold uppercase tracking-wider"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  const reviews = [
    {
      name: "Anjali R.",
      text: "I was so nervous to go to the dentist after avoiding it for years. Dr. Priya and the team made it so easy and painless. Highly recommend!",
      treatment: "Root Canal",
    },
    {
      name: "Vikram S.",
      text: "Best clinic I've ever been to. Transparent pricing, no waiting time, and excellent care. Got my teeth whitened and they look great.",
      treatment: "Teeth Whitening",
    },
    {
      name: "Meena K.",
      text: "My kids actually look forward to visiting the dentist now! The staff is incredibly friendly and patient with children.",
      treatment: "Kids Dental",
    },
  ];

  return (
    <section
      id="reviews"
      className="py-24 relative overflow-hidden bg-[#FAFAFA]"
    >
      {/* Decorative Blobs */}
      <div className="absolute top-0 right-0 translate-x-1/4 -translate-y-1/4 w-[600px] h-[600px] bg-[#EC4899]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 -translate-x-1/4 translate-y-1/4 w-[600px] h-[600px] bg-[#6366F1]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <span className="text-[12px] font-bold tracking-[2px] uppercase text-transparent bg-clip-text bg-gradient-to-r from-[#FB923C] to-[#EC4899] block mb-3">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#18181B] mb-6">
            Real People. <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FB923C] via-[#EC4899] to-[#9333EA]">Real Results.</span>
          </h2>
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex gap-1">
              {[...Array(5)].map((_, j) => (
                <Star key={j} className="w-5 h-5 fill-[#F97316] text-[#F97316]" />
              ))}
            </div>
            <span className="text-[#18181B] font-bold text-sm">4.9/5 Rating</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-white/70 backdrop-blur-2xl border border-white rounded-[32px] shadow-[0_15px_40px_rgba(0,0,0,0.02)] group-hover:shadow-[0_25px_60px_rgba(0,0,0,0.06)] group-hover:-translate-y-2 transition-all duration-500" />
              
              <div className="relative p-10 h-full flex flex-col">
                <div className="text-5xl text-[#F97316]/20 font-serif mb-4 h-8 leading-none">“</div>
                
                <blockquote className="text-[#18181B]/80 text-base leading-relaxed mb-8 italic font-medium">
                  {r.text}
                </blockquote>
                
                <div className="mt-auto pt-8 border-t border-[#E2E0D8]/50 flex justify-between items-end">
                  <div>
                    <span className="text-base font-bold text-[#18181B] block">
                      {r.name}
                    </span>
                    <span className="text-xs font-bold tracking-widest uppercase text-[#A1A1AA]">
                      {r.treatment}
                    </span>
                  </div>
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="w-3 h-3 fill-[#F97316] text-[#F97316]" />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Booking() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [selectedDay, setSelectedDay] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const times = ["Morning", "Afternoon", "Evening"];

  const onSubmit = async (data: any) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1000));
    setIsSubmitting(false);
    setIsSuccess(true);
    toast.success("Appointment request sent successfully!");
    reset();
  };

  return (
    <section
      id="book"
      className="py-24 relative overflow-hidden bg-[#FAFAFA]"
    >
      {/* Decorative Blobs */}
      <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-br from-[#FB923C]/20 to-[#EC4899]/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-[#6366F1]/20 to-[#9333EA]/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative group"
        >
          {/* Subtle Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#FB923C]/5 via-[#EC4899]/5 to-[#9333EA]/5 rounded-[32px] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          
          <div className="relative bg-white/70 backdrop-blur-2xl border border-white p-8 md:p-12 rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.05)]">
            {isSuccess ? (
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center py-12"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-[#FB923C] to-[#EC4899] text-white rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-lg transform rotate-12">
                  <Smile className="w-10 h-10" />
                </div>
                <h3 className="text-4xl font-bold text-[#18181B] mb-4">
                  You're all set! 🎉
                </h3>
                <p className="text-[#18181B]/70 text-lg mb-10 max-w-sm mx-auto">
                  We've received your request and will call you
                  within 2 hours to confirm your perfect slot.
                </p>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="bg-[#18181B] text-white px-8 py-4 rounded-xl font-semibold hover:bg-black transition-all shadow-lg hover:shadow-xl"
                >
                  Book another appointment
                </button>
              </motion.div>
            ) : (
              <>
                <div className="text-center mb-12">
                  <span className="text-[12px] font-bold tracking-[2px] uppercase text-transparent bg-clip-text bg-gradient-to-r from-[#FB923C] to-[#EC4899] block mb-3">
                    Get Started Today
                  </span>
                  <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#18181B] mb-4">
                    Book Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FB923C] via-[#EC4899] to-[#9333EA]">Appointment</span>
                  </h2>
                  <p className="text-[#18181B]/60 text-base max-w-md mx-auto">
                    Take the first step towards your perfect smile. Quick, easy, and stress-free.
                  </p>
                </div>

                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-8"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-[#18181B] px-1">
                        Full Name <span className="text-[#EC4899]">*</span>
                      </label>
                      <input
                        {...register("name", { required: true })}
                        className="w-full bg-white/50 border border-[#E2E0D8] rounded-xl h-14 px-5 text-[#18181B] placeholder-[#A1A1AA] focus:bg-white focus:border-[#F97316] focus:ring-4 focus:ring-[#F97316]/10 outline-none transition-all duration-300"
                        placeholder="e.g. John Doe"
                      />
                      {errors.name && (
                        <span className="text-[#EC4899] text-xs font-medium px-1">Name is required</span>
                      )}
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-[#18181B] px-1">
                        Mobile Number <span className="text-[#EC4899]">*</span>
                      </label>
                      <input
                        {...register("phone", { required: true })}
                        type="tel"
                        className="w-full bg-white/50 border border-[#E2E0D8] rounded-xl h-14 px-5 text-[#18181B] placeholder-[#A1A1AA] focus:bg-white focus:border-[#F97316] focus:ring-4 focus:ring-[#F97316]/10 outline-none transition-all duration-300"
                        placeholder="+91 00000 00000"
                      />
                      {errors.phone && (
                        <span className="text-[#EC4899] text-xs font-medium px-1">Phone is required</span>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-[#18181B] px-1">
                      Service Interested In
                    </label>
                    <select
                      {...register("service")}
                      className="w-full bg-white/50 border border-[#E2E0D8] rounded-xl h-14 px-5 text-[#18181B] focus:bg-white focus:border-[#F97316] focus:ring-4 focus:ring-[#F97316]/10 outline-none transition-all duration-300 appearance-none"
                    >
                      <option>General Check-up</option>
                      <option>Teeth Whitening</option>
                      <option>Braces & Aligners</option>
                      <option>Root Canal</option>
                      <option>Dental Implants</option>
                      <option>Kids Dentistry</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div className="space-y-3">
                    <label className="block text-sm font-semibold text-[#18181B] px-1">
                      Preferred Day
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {days.map((day) => (
                        <button
                          key={day}
                          type="button"
                          onClick={() => setSelectedDay(day)}
                          className={`px-5 py-2.5 rounded-xl text-sm font-bold border transition-all duration-300 ${
                            selectedDay === day
                              ? "bg-[#18181B] border-[#18181B] text-white shadow-lg transform scale-105"
                              : "bg-white/50 border-[#E2E0D8] text-[#18181B] hover:border-[#F97316] hover:bg-white"
                          }`}
                        >
                          {day}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="block text-sm font-semibold text-[#18181B] px-1">
                      Preferred Time
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {times.map((time) => (
                        <button
                          key={time}
                          type="button"
                          onClick={() => setSelectedTime(time)}
                          className={`px-5 py-2.5 rounded-xl text-sm font-bold border transition-all duration-300 ${
                            selectedTime === time
                              ? "bg-[#18181B] border-[#18181B] text-white shadow-lg transform scale-105"
                              : "bg-white/50 border-[#E2E0D8] text-[#18181B] hover:border-[#F97316] hover:bg-white"
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-[#18181B] px-1">
                      Message (Optional)
                    </label>
                    <textarea
                      {...register("message")}
                      className="w-full bg-white/50 border border-[#E2E0D8] rounded-xl p-5 text-[#18181B] placeholder-[#A1A1AA] focus:bg-white focus:border-[#F97316] focus:ring-4 focus:ring-[#F97316]/10 outline-none transition-all duration-300 min-h-[120px] resize-none"
                      placeholder="Anything we should know before your visit?"
                    />
                  </div>

                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-[#18181B] to-[#2D2D30] text-white h-16 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:shadow-[0_10px_25px_rgba(0,0,0,0.15)] hover:-translate-y-1 transition-all duration-300 disabled:opacity-70 group"
                    >
                      {isSubmitting ? (
                        <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          Book My Appointment
                          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-center gap-4 pt-2">
                    <div className="h-px bg-[#E2E0D8] flex-1" />
                    <p className="text-[11px] font-bold tracking-widest uppercase text-[#A1A1AA] flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#F97316]" /> 
                      Secure & Private
                    </p>
                    <div className="h-px bg-[#E2E0D8] flex-1" />
                  </div>
                </form>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Location() {
  return (
    <section
      id="location"
      className="py-24 relative overflow-hidden bg-[#FAFAFA]"
    >
      {/* Decorative Blur Blobs */}
      <div className="absolute top-0 right-0 translate-x-1/4 -translate-y-1/4 w-[400px] h-[400px] bg-gradient-to-br from-[#FB923C]/10 to-[#EC4899]/10 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 -translate-x-1/4 translate-y-1/4 w-[400px] h-[400px] bg-gradient-to-tr from-[#6366F1]/10 to-[#9333EA]/10 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-[12px] font-bold tracking-[2px] uppercase text-transparent bg-clip-text bg-gradient-to-r from-[#FB923C] to-[#EC4899] block mb-3">
            Visit Our Clinic
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#18181B]">
            Find Us in <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FB923C] via-[#EC4899] to-[#9333EA]">Chennai</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Map Container */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white h-[450px] lg:h-auto min-h-[400px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.587979603332!2d80.2583592!3d13.0645601!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52661005a74e5f%3A0x6095904838634812!2sAnna%20Salai%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1714646820000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 grayscale contrast-125 hover:grayscale-0 transition-all duration-700"
            />
            {/* Map Overlay for Premium Look */}
            <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,0.1)]" />
          </motion.div>

          {/* Info Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/70 backdrop-blur-xl border border-white p-8 md:p-12 rounded-3xl shadow-xl flex flex-col justify-between"
          >
            <div className="space-y-12">
              <div>
                <span className="text-[11px] font-bold tracking-[2px] uppercase text-[#F97316] mb-6 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#F97316]/10 flex items-center justify-center">
                    <MapPin className="w-4 h-4" />
                  </div>
                  Location details
                </span>
                <address className="not-italic">
                  <h3 className="text-2xl font-bold text-[#18181B] mb-3">
                    Smiling Buddha Dental Clinic
                  </h3>
                  <p className="text-[#18181B]/70 text-lg leading-relaxed font-medium">
                    123 Anna Salai, Opposite Metro Station<br />
                    Chennai, Tamil Nadu 600002
                  </p>
                </address>
              </div>

              <div>
                <span className="text-[11px] font-bold tracking-[2px] uppercase text-[#EC4899] mb-6 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#EC4899]/10 flex items-center justify-center">
                    <Clock className="w-4 h-4" />
                  </div>
                  Opening Hours
                </span>
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-3 border-b border-[#E2E0D8]/50">
                    <span className="font-bold text-[#18181B]">Mon – Sat</span>
                    <span className="text-[#18181B]/70 font-medium">9:00 AM – 8:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center py-3">
                    <span className="font-bold text-[#A1A1AA]">Sunday</span>
                    <span className="text-[#A1A1AA] font-medium italic">Closed</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-12">
              <a
                href="#"
                className="bg-[#18181B] text-white px-8 py-4 rounded-xl font-bold text-center hover:bg-black transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                Get Directions <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/910000000000"
                className="bg-[#25D366] text-white px-8 py-4 rounded-xl font-bold text-center hover:bg-[#20b958] transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                WhatsApp Us <Phone className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#18181B] py-16 text-[#A1A1AA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12 border-b border-[#27272A] pb-12">
          <div className="flex flex-col items-start gap-4">
            <a
              href="#"
              className="flex items-center gap-2 text-white"
            >
              <Smile className="w-8 h-8 text-[#F97316]" />
              <span className="font-semibold text-xl tracking-tight">
                Smiling Buddha
              </span>
            </a>
            <p className="text-[14px] max-w-xs">
              Gentle dental care for every smile in Chennai.
              Making dentistry approachable.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-8 sm:gap-12 text-[14px]">
            <a
              href="#services"
              className="hover:text-white transition-colors"
            >
              Services
            </a>
            <a
              href="#why-us"
              className="hover:text-white transition-colors"
            >
              About Us
            </a>
            <a
              href="#reviews"
              className="hover:text-white transition-colors"
            >
              Reviews
            </a>
            <a
              href="#location"
              className="hover:text-white transition-colors"
            >
              Contact
            </a>
            <a
              href="#"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-[12px]">
          <p>
            © 2026 Smiling Buddha Dental Clinic. All rights
            reserved.
          </p>
          <div className="flex items-center gap-4 text-white">
            <a
              href="tel:+910000000000"
              className="hover:text-[#F97316]"
            >
              📞 +91 00000 00000
            </a>
            <a href="#" className="hover:text-[#F97316]">
              📧 hello@smilingbuddha.in
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  const handleStart = () => setIsDragging(true);
  const handleEnd = () => setIsDragging(false);

  const handleMove = React.useCallback(
    (clientX: number) => {
      if (!isDragging || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
      const percent = (x / rect.width) * 100;
      setSliderPosition(percent);
    },
    [isDragging]
  );

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => handleMove(e.clientX);
    const onTouchMove = (e: TouchEvent) => handleMove(e.touches[0].clientX);

    if (isDragging) {
      window.addEventListener("mousemove", onMouseMove);
      window.addEventListener("touchmove", onTouchMove);
      window.addEventListener("mouseup", handleEnd);
      window.addEventListener("touchend", handleEnd);
    }

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("mouseup", handleEnd);
      window.removeEventListener("touchend", handleEnd);
    };
  }, [isDragging, handleMove]);

  return (
    <section id="gallery" className="py-24 relative overflow-hidden bg-[#FAFAFA]">
      {/* Decorative Blobs */}
      <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-br from-[#FB923C]/10 to-[#EC4899]/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-[#6366F1]/10 to-[#9333EA]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-[12px] font-bold tracking-[2px] uppercase text-transparent bg-clip-text bg-gradient-to-r from-[#FB923C] to-[#EC4899] block mb-3">
            Transformations
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#18181B]">
            See the <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FB923C] via-[#EC4899] to-[#9333EA]">Difference</span>
          </h2>
          <p className="mt-4 text-[#18181B]/60 max-w-2xl mx-auto text-lg">
            Drag the slider to see the professional results of our teeth whitening treatment.
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-white/70 backdrop-blur-2xl border border-white p-6 md:p-10 rounded-[40px] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)]">
            <div
              ref={containerRef}
              className="relative w-full aspect-[4/3] sm:aspect-[16/10] select-none cursor-ew-resize overflow-hidden rounded-[24px] shadow-2xl group"
              onMouseDown={handleStart}
              onTouchStart={handleStart}
            >
              {/* After Image (Background) */}
              <ImageWithFallback
                src={TEETH_IMG}
                alt="After treatment"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />

              {/* Before Image (Clipped) */}
              <div
                className="absolute inset-0 w-full h-full pointer-events-none"
                style={{
                  clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
                }}
              >
                <ImageWithFallback
                  src={TEETH_IMG}
                  alt="Before treatment"
                  className="absolute inset-0 w-full h-full object-cover sepia-[.4] saturate-[.8] brightness-[.85] contrast-[1.1]"
                />
              </div>

              {/* Vertical Divider Line */}
              <div
                className="absolute top-0 bottom-0 w-[2px] bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] z-20"
                style={{ left: `calc(${sliderPosition}% - 1px)` }}
              />

              {/* Slider Handle */}
              <div
                className="absolute top-1/2 -translate-y-1/2 z-30"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-[0_8px_30px_rgba(0,0,0,0.3)] border-[3px] border-white active:scale-95 transition-transform group-hover:scale-110">
                  <div className="flex gap-1.5">
                    <div className="w-[3px] h-4 bg-[#F97316] rounded-full"></div>
                    <div className="w-[3px] h-4 bg-[#F97316] rounded-full"></div>
                  </div>
                </div>
              </div>

              {/* Badges */}
              <div className="absolute top-6 left-6 bg-black/40 backdrop-blur-md text-white px-5 py-2 rounded-full text-[10px] font-bold tracking-[2px] uppercase shadow-lg border border-white/20">
                Before
              </div>
              <div className="absolute top-6 right-6 bg-white/80 backdrop-blur-md text-[#18181B] px-5 py-2 rounded-full text-[10px] font-bold tracking-[2px] uppercase shadow-lg border border-white/50">
                After
              </div>
            </div>
            
            <div className="mt-10 flex flex-col sm:flex-row justify-between items-center gap-6 px-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FB923C] to-[#EC4899] flex items-center justify-center shadow-lg transform -rotate-6">
                  <Smile className="w-6 h-6 text-white" />
                </div>
                <div>
                  <span className="text-lg font-bold text-[#18181B] block">
                    Teeth Whitening
                  </span>
                  <span className="text-sm text-[#A1A1AA] font-medium italic">Professional Results</span>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <div className="px-4 py-2 rounded-full bg-[#FB923C]/10 text-[#F97316] text-xs font-bold uppercase tracking-wider">
                  2 Shades Brighter
                </div>
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-[#FB923C] to-[#EC4899]"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-[#E2E0D8]"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-[#E2E0D8]"></div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="font-['Inter'] bg-[#FFFFFF] text-[#18181B] selection:bg-[#F97316]/20">
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <WhyUs />
        <Team />
        <Reviews />
        <BeforeAfter />
        <Booking />
        <Location />
      </main>
      <Footer />
      <Toaster position="top-center" />
    </div>
  );
}