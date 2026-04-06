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
  const inactiveSchools = mockSchools.filter((s) => !s.ecoClubFormed).length
  const coveragePercent = Math.round((stats.activeClubs / stats.totalSchools) * 100)

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        {/* Admin Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
              <Shield className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-mono text-2xl font-bold text-foreground">
                Officer Monitoring Dashboard
              </h1>
              <p className="text-sm text-muted-foreground">
                State-level overview of Eco-Club implementation across Maharashtra
              </p>
            </div>
          </div>
          <Badge variant="outline" className="gap-1 px-3 py-1.5 text-sm">
            <span className="h-2 w-2 rounded-full bg-primary" />
            Live Monitoring
          </Badge>
        </div>

        {/* Key Metrics */}
        <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-5">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 text-muted-foreground">
                <School className="h-4 w-4" />
                <span className="text-xs">Total Schools</span>
              </div>
              <p className="mt-1 font-mono text-2xl font-bold text-foreground">
                {stats.totalSchools.toLocaleString()}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Leaf className="h-4 w-4" />
                <span className="text-xs">Active Eco-Clubs</span>
              </div>
              <p className="mt-1 font-mono text-2xl font-bold text-foreground">
                {stats.activeClubs.toLocaleString()}
              </p>
              <p className="mt-1 text-xs text-primary">{coveragePercent}% coverage</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 text-muted-foreground">
                <CalendarCheck className="h-4 w-4" />
                <span className="text-xs">Activities This Month</span>
              </div>
              <p className="mt-1 font-mono text-2xl font-bold text-foreground">
                {stats.totalActivities.toLocaleString()}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Users className="h-4 w-4" />
                <span className="text-xs">Student Participation</span>
              </div>
              <p className="mt-1 font-mono text-2xl font-bold text-foreground">
                {stats.totalParticipation.toLocaleString()}
              </p>
            </CardContent>
          </Card>

          <Card className="border-destructive/20 bg-destructive/5">
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 text-destructive">
                <AlertTriangle className="h-4 w-4" />
                <span className="text-xs">Inactive Clubs</span>
              </div>
              <p className="mt-1 font-mono text-2xl font-bold text-foreground">
                {inactiveSchools}
              </p>
              <p className="mt-1 text-xs text-destructive">Needs attention</p>
            </CardContent>
          </Card>
        </div>

        {/* Performance Trend Indicator */}
        <Card className="mb-8">
          <CardContent className="flex flex-wrap items-center gap-6 py-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-foreground">Monthly Trend</span>
            </div>
            <div className="flex flex-wrap gap-6 text-sm">
              <span className="text-muted-foreground">
                Activities:{" "}
                <span className="font-mono font-semibold text-primary">+12.6%</span> vs last month
              </span>
              <span className="text-muted-foreground">
                Participation:{" "}
                <span className="font-mono font-semibold text-primary">+118.5%</span> vs last month
              </span>
              <span className="text-muted-foreground">
                New clubs:{" "}
                <span className="font-mono font-semibold text-primary">+45</span> this month
              </span>
            </div>
          </CardContent>
        </Card>

        {/* District Table */}
        <div className="mb-8">
          <DistrictTable />
        </div>

        {/* School Table & Activity Feed */}
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <SchoolListTable />
          </div>
          <div>
            <ActivityList />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
