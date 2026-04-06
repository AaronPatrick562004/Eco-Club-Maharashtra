import {
  TreePine,
  Recycle,
  Droplets,
  Zap,
  Sparkles,
  Bug,
  Footprints,
  Calendar,
  Flower2,
  Ban,
  ClipboardCheck,
  BarChart3,
  Shield,
  Award,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const activities = [
  { icon: TreePine, label: "Tree Plantation & Nurturing", color: "text-chart-1" },
  { icon: Recycle, label: "Waste Segregation & Recycling", color: "text-chart-2" },
  { icon: Ban, label: "Plastic-Free Campus", color: "text-chart-3" },
  { icon: Droplets, label: "Water Conservation", color: "text-chart-4" },
  { icon: Zap, label: "Energy Saving Practices", color: "text-chart-5" },
  { icon: Sparkles, label: "Cleanliness Drives", color: "text-chart-1" },
  { icon: Bug, label: "Biodiversity Awareness", color: "text-chart-2" },
  { icon: Footprints, label: "Nature Walks / Eco-Trails", color: "text-chart-3" },
  { icon: Calendar, label: "Environmental Day Celebrations", color: "text-chart-4" },
  { icon: Flower2, label: "Composting / Kitchen Garden", color: "text-chart-5" },
]

const trackingFeatures = [
  {
    icon: ClipboardCheck,
    title: "Digital Activity Logging",
    description:
      "Schools log each activity with date, description, student participation count, and photo evidence directly on the platform.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Analytics",
    description:
      "District and block officers can view real-time dashboards showing activity completion rates, participation trends, and district-level comparisons.",
  },
  {
    icon: Shield,
    title: "Hierarchical Monitoring",
    description:
      "Block Education Officers, District Officers, and State Officials each have tailored dashboards for their jurisdiction level.",
  },
  {
    icon: Award,
    title: "Recognition & Ranking",
    description:
      "Automatic scoring and ranking of eco-clubs based on activity frequency, student participation, and diversity of activities conducted.",
  },
]

export function ProposalSection() {
  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Government Proposal
          </p>
          <h2 className="mt-2 text-balance font-mono text-3xl font-bold text-foreground lg:text-4xl">
            Digital Tracking Framework for Eco-Clubs
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
            As per Government Resolution dated 06 February 2026, this platform proposes a unified digital system
            to track implementation of Eco-Club activities across all government, aided, and unaided schools in Maharashtra.
          </p>
        </div>

        {/* Objectives */}
        <div className="mt-16">
          <h3 className="text-center font-mono text-xl font-bold text-foreground">
            Eco-Club Objectives
          </h3>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              "Develop environmental awareness among students",
              "Promote sustainable habits and responsible behaviour",
              "Encourage participation in conservation activities",
              "Connect students with nature and local environment",
              "Support Mission LiFE goals at school level",
            ].map((objective, index) => (
              <div
                key={index}
                className="flex items-start gap-3 rounded-lg border border-border bg-card p-4"
              >
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                  {index + 1}
                </div>
                <p className="text-sm leading-relaxed text-foreground">{objective}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mandated Activities */}
        <div className="mt-16">
          <h3 className="text-center font-mono text-xl font-bold text-foreground">
            Mandated Activities to Track
          </h3>
          <p className="mt-2 text-center text-sm text-muted-foreground">
            Each school must conduct at least one activity per month from the following categories
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {activities.map((activity) => (
              <div
                key={activity.label}
                className="flex flex-col items-center gap-2 rounded-lg border border-border bg-card p-4 text-center transition-colors hover:border-primary/30 hover:bg-secondary"
              >
                <activity.icon className={`h-8 w-8 ${activity.color}`} />
                <span className="text-xs font-medium leading-tight text-foreground">
                  {activity.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Tracking System */}
        <div className="mt-16">
          <h3 className="text-center font-mono text-xl font-bold text-foreground">
            Proposed Tracking System
          </h3>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {trackingFeatures.map((feature) => (
              <Card key={feature.title} className="border-border">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <feature.icon className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="text-base font-semibold">
                      {feature.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Implementation Plan */}
        <div className="mt-16">
          <h3 className="text-center font-mono text-xl font-bold text-foreground">
            Implementation Plan
          </h3>
          <div className="mx-auto mt-6 max-w-3xl">
            {[
              {
                phase: "Phase 1",
                title: "School Registration & Eco-Club Formation",
                items: [
                  "All schools register on the platform with UDISE code",
                  "Appoint Eco-Club coordinator (teacher in-charge)",
                  "Register student volunteers",
                  "Complete eco-club formation checklist",
                ],
              },
              {
                phase: "Phase 2",
                title: "Activity Logging & Documentation",
                items: [
                  "Monthly activity submission with photos/reports",
                  "Student participation tracking",
                  "Activity categorization as per GR guidelines",
                  "Notice board display documentation",
                ],
              },
              {
                phase: "Phase 3",
                title: "Monitoring & Reporting",
                items: [
                  "Block-level officer dashboards for monitoring",
                  "District-level aggregated reports",
                  "State-level analytics and trends",
                  "Periodic performance assessment",
                ],
              },
              {
                phase: "Phase 4",
                title: "Recognition & Scaling",
                items: [
                  "Best performing eco-club identification",
                  "Awards and recognition at district/state level",
                  "Community involvement metrics",
                  "Annual impact assessment report",
                ],
              },
            ].map((phase, index) => (
              <div key={phase.phase} className="relative flex gap-4 pb-8 last:pb-0">
                {index < 3 && (
                  <div className="absolute left-[19px] top-10 h-[calc(100%-16px)] w-px bg-border" />
                )}
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {phase.phase.split(" ")[1]}
                </div>
                <div className="flex-1">
                  <div className="rounded-lg border border-border bg-card p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                      {phase.phase}
                    </p>
                    <h4 className="mt-1 font-semibold text-foreground">{phase.title}</h4>
                    <ul className="mt-3 flex flex-col gap-1.5">
                      {phase.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/50" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
