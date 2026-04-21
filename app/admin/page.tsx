import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { DistrictTable } from "@/components/district-table"
import { SchoolListTable } from "@/components/school-list-table"
import { ActivityList } from "@/components/activity-list"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Shield,
  School,
  Leaf,
  CalendarCheck,
  Users,
  TrendingUp,
  AlertTriangle,
} from "lucide-react"
import { getTotalStats, mockSchools } from "@/lib/eco-club-data"

export default function AdminDashboardPage() {
  const stats = getTotalStats()
  const inactiveSchools = mockSchools.filter((s) =>!s.ecoClubFormed).length
  const coveragePercent = Math.round((stats.activeClubs / stats.totalSchools) * 100)

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto w-full max-w-7xl px-3 py-4 sm:px-4 sm:py-6 lg:px-8 lg:py-8">
        {/* Admin Header - Stacks on mobile */}
        <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <div className="flex items-start gap-3 sm:items-center">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary sm:h-12 sm:w-12 sm:rounded-xl">
              <Shield className="h-5 w-5 text-primary-foreground sm:h-6 sm:w-6" />
            </div>
            <div className="min-w-0"> {/* prevents text overflow */}
              <h1 className="font-mono text-lg font-bold leading-tight text-foreground sm:text-xl md:text-2xl">
                Admin
              </h1>
              <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
                State-level overview of Eco-Club implementation across Maharashtra
              </p>
            </div>
          </div>
          <Badge
            variant="outline"
            className="h-9 min-h- w-fit gap-1.5 px-3 py-1.5 text-xs sm:h-auto sm:text-sm"
          >
            <span className="h-2 w-2 shrink-0 rounded-full bg-primary animate-pulse" />
            Live Monitoring
          </Badge>
        </div>

        {/* Key Metrics - 1 col mobile, 2 col small, 3 col tablet, 5 col desktop */}
        <div className="mb-6 grid grid-cols-1 gap-3 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          <MetricCard
            icon={<School className="h-4 w-4" />}
            label="Total Schools"
            value={stats.totalSchools}
          />

          <MetricCard
            icon={<Leaf className="h-4 w-4" />}
            label="Active Eco-Clubs"
            value={stats.activeClubs}
            subtext={`${coveragePercent}% coverage`}
            subtextColor="text-primary"
          />

          <MetricCard
            icon={<CalendarCheck className="h-4 w-4" />}
            label="Activities This Month"
            value={stats.totalActivities}
          />

          <MetricCard
            icon={<Users className="h-4 w-4" />}
            label="Student Participation"
            value={stats.totalParticipation}
          />

          <MetricCard
            icon={<AlertTriangle className="h-4 w-4" />}
            label="Inactive Clubs"
            value={inactiveSchools}
            subtext="Needs attention"
            variant="destructive"
          />
        </div>

        {/* Performance Trend - Horizontal scroll on tiny screens */}
        <Card className="mb-6 sm:mb-8">
          <CardContent className="py-3 sm:py-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
              <div className="flex items-center gap-2 shrink-0">
                <TrendingUp className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium text-foreground">Monthly Trend</span>
              </div>
              <div className="flex gap-4 overflow-x-auto pb-1 text-xs sm:gap-6 sm:pb-0 sm:text-sm [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <StatPill label="Activities" value="+12.6%" />
                <StatPill label="Participation" value="+118.5%" />
                <StatPill label="New clubs" value="+45" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* District Table - Full width, component handles its own responsiveness */}
        <div className="mb-6 sm:mb-8 overflow-x-auto">
          <DistrictTable />
        </div>

        {/* School Table & Activity Feed - Stack on mobile/tablet */}
        <div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
          <div className="lg:col-span-2 min-w-0"> {/* min-w-0 prevents grid blowout */}
            <SchoolListTable />
          </div>
          <div className="min-w-0">
            <ActivityList />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

// Extracted components for reuse and cleaner code

function MetricCard({
  icon,
  label,
  value,
  subtext,
  subtextColor = "text-muted-foreground",
  variant = "default"
}: {
  icon: React.ReactNode
  label: string
  value: number
  subtext?: string
  subtextColor?: string
  variant?: "default" | "destructive"
}) {
  return (
    <Card className={variant === "destructive"? "border-destructive/20 bg-destructive/5" : ""}>
      <CardContent className="p-4 sm:pt-6">
        <div className={`flex items-center gap-2 ${variant === "destructive"? "text-destructive" : "text-muted-foreground"}`}>
          {icon}
          <span className="text-xs leading-tight">{label}</span>
        </div>
        <p className="mt-1 font-mono text-xl font-bold leading-none text-foreground sm:text-2xl">
          {value.toLocaleString()}
        </p>
        {subtext && (
          <p className={`mt-1 text-xs ${variant === "destructive"? "text-destructive" : subtextColor}`}>
            {subtext}
          </p>
        )}
      </CardContent>
    </Card>
  )
}

function StatPill({ label, value }: { label: string; value: string }) {
  return (
    <span className="whitespace-nowrap text-muted-foreground">
      {label}: <span className="font-mono font-semibold text-primary">{value}</span> vs last month
    </span>
  )
}