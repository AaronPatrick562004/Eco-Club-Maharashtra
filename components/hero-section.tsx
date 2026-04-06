"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Leaf, School, Users, CalendarDays } from "lucide-react"
import { Button } from "@/components/ui/button"
import { getTotalStats } from "@/lib/eco-club-data"

export function HeroSection() {
  const stats = getTotalStats()

  return (
    <section className="relative overflow-hidden min-h-[80vh] flex items-center">
      {/* Background Image - Lighter overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-eco.jpg"
          alt="Students participating in eco-club activities"
          fill
          className="object-cover"
          priority
        />
        {/* Lighter overlay - changed from bg-black/50 to bg-black/30 */}
        <div className="absolute inset-0 bg-black/30" />
      </div>

      <div className="relative z-10 w-full mx-auto max-w-7xl px-4 py-20 lg:px-8 lg:py-32">
        <div className="max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/10 backdrop-blur-sm px-4 py-1.5 text-sm text-white">
            <Leaf className="h-4 w-4" />
            <span>Mission LiFE - Lifestyle for Environment</span>
          </div>

          <h1 className="text-balance font-mono text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white">
            Eco-Club Activity Tracker
          </h1>

          <p className="mt-4 text-pretty text-base sm:text-lg leading-relaxed text-white/90">
            A comprehensive digital platform for the Government of Maharashtra to monitor, track, and celebrate 
            Eco-Club activities across all schools in the state.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" className="gap-2 bg-white text-green-800 hover:bg-gray-100 shadow-lg" asChild>
              <Link href="/dashboard">
                School Dashboard
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white backdrop-blur-sm" asChild>
              <Link href="/admin">
                Officer Monitor
              </Link>
            </Button>
          </div>
        </div>

        {/* Stats Cards - Lighter background */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {[
            { icon: School, label: "Schools Registered", value: stats.totalSchools.toLocaleString() },
            { icon: Leaf, label: "Active Eco-Clubs", value: stats.activeClubs.toLocaleString() },
            { icon: CalendarDays, label: "Activities This Month", value: stats.totalActivities.toLocaleString() },
            { icon: Users, label: "Students Engaged", value: stats.totalParticipation.toLocaleString() },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-white/20 bg-black/10 backdrop-blur-sm p-2 sm:p-3 md:p-4 transition-all hover:bg-black/20"
            >
              <stat.icon className="mb-1 sm:mb-2 h-4 w-4 sm:h-5 sm:w-5 text-white/90" />
              <p className="font-mono text-sm sm:text-base md:text-xl lg:text-2xl font-bold text-white">
                {stat.value}
              </p>
              <p className="mt-0.5 text-[9px] sm:text-[10px] md:text-xs text-white/80">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}