import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ProposalSection } from "@/components/proposal-section"
import { Footer } from "@/components/footer"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Download, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <ProposalSection />

        {/* How it Works Preview - Responsive */}
        <section className="border-t border-gray-200 bg-gray-50 py-12 sm:py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid items-center gap-8 lg:grid-cols-2">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-green-700">
                  Platform Preview
                </p>
                <h2 className="mt-2 text-balance font-mono text-2xl sm:text-3xl font-bold text-gray-900">
                  Built for Every Stakeholder
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-gray-600">
                  From school coordinators logging activities to state-level officers analyzing trends,
                  the platform serves every level of the education hierarchy.
                </p>

                <div className="mt-6 sm:mt-8 flex flex-col gap-3 sm:gap-4">
                  {[
                    {
                      title: "School Coordinators",
                      desc: "Log activities, upload photos, manage student volunteers, and track monthly compliance.",
                      href: "/dashboard",
                    },
                    {
                      title: "Block & District Officers",
                      desc: "Monitor eco-club implementation, view district analytics, and identify underperforming schools.",
                      href: "/admin",
                    },
                    {
                      title: "State Officials",
                      desc: "Access statewide analytics, generate reports, and recognize best-performing eco-clubs.",
                      href: "/reports",
                    },
                  ].map((role) => (
                    <Link
                      key={role.title}
                      href={role.href}
                      className="group flex items-start gap-3 sm:gap-4 rounded-lg border border-gray-200 bg-white p-3 sm:p-4 transition-colors hover:border-green-700/30"
                    >
                      <div className="flex-1">
                        <h4 className="text-sm sm:text-base font-semibold text-gray-900">{role.title}</h4>
                        <p className="mt-1 text-xs sm:text-sm text-gray-600">{role.desc}</p>
                      </div>
                      <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-gray-400 transition-transform group-hover:translate-x-1 group-hover:text-green-700" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="relative overflow-hidden rounded-xl border border-gray-200 shadow-lg">
                <Image
                  src="/images/eco-activities.jpg"
                  alt="Students participating in eco-club activities"
                  width={640}
                  height={420}
                  className="w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section - Responsive */}
        <section className="bg-gradient-to-r from-green-800 to-green-600 py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 text-center lg:px-8">
            <h2 className="text-balance font-mono text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
              Ready to Implement Statewide?
            </h2>
            <p className="mx-auto mt-3 sm:mt-4 max-w-xl text-pretty text-sm sm:text-base leading-relaxed text-white/80">
              This proposal outlines a complete digital framework for tracking Eco-Club activities as per the 
              Government Resolution. Review the dashboards and analytics to see the platform in action.
            </p>
            <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <Button
                size="lg"
                variant="secondary"
                className="gap-2 bg-white text-green-800 hover:bg-gray-100"
                asChild
              >
                <Link href="/admin">
                  <FileText className="h-4 w-4" />
                  View Full Dashboard
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="gap-2 border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
                asChild
              >
                <a 
                  href="/downloads/government-proposal.pdf" 
                  download="Eco-Club-Government-Proposal.pdf"
                >
                  <Download className="h-4 w-4" />
                  Download Proposal PDF
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}