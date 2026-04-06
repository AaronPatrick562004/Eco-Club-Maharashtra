import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import {
  MonthlyProgressChart,
  DistrictComparisonChart,
  ActivityTypeDistribution,
  StudentParticipationChart,
} from "@/components/analytics-charts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  BarChart3,
  TrendingUp,
  Award,
  Star,
  Download,
  FileText,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { getTotalStats, mockSchools } from "@/lib/eco-club-data"

export default function ReportsPage() {
  const stats = getTotalStats()
  const topSchools = [...mockSchools]
    .filter((s) => s.ecoClubFormed)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 5)

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        {/* Page Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
              <BarChart3 className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-mono text-2xl font-bold text-foreground">
                Reports & Analytics
              </h1>
              <p className="text-sm text-muted-foreground">
                Comprehensive analytics for Eco-Club activities across Maharashtra
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <FileText className="h-4 w-4" />
              Generate Report
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="h-4 w-4" />
              Export Data
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="pt-6">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-primary" />
                <span className="text-xs font-medium text-primary">Growth Rate</span>
              </div>
              <p className="mt-1 font-mono text-3xl font-bold text-foreground">+23%</p>
              <p className="mt-1 text-xs text-muted-foreground">Eco-club adoption this quarter</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="text-xs">Avg Activities/School</span>
              </div>
              <p className="mt-1 font-mono text-3xl font-bold text-foreground">
                {(stats.totalActivities / stats.activeClubs * 12).toFixed(1)}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">Per year projection</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="text-xs">Avg Students/Activity</span>
              </div>
              <p className="mt-1 font-mono text-3xl font-bold text-foreground">
                {Math.round(stats.totalParticipation / stats.totalActivities)}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">Across all districts</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="text-xs">State Coverage</span>
              </div>
              <p className="mt-1 font-mono text-3xl font-bold text-foreground">
                {Math.round((stats.activeClubs / stats.totalSchools) * 100)}%
              </p>
              <p className="mt-1 text-xs text-muted-foreground">Schools with active eco-clubs</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Grid */}
        <div className="mb-8 grid gap-8 lg:grid-cols-2">
          <MonthlyProgressChart />
          <DistrictComparisonChart />
        </div>

        <div className="mb-8 grid gap-8 lg:grid-cols-2">
          <ActivityTypeDistribution />
          <StudentParticipationChart />
        </div>

        {/* Top Performing Schools */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Award className="h-5 w-5 text-chart-5" />
              Top Performing Eco-Clubs
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-sm text-muted-foreground">
              Schools recognized for outstanding eco-club activities as per monitoring criteria
            </p>
            <div className="grid gap-3 md:grid-cols-5">
              {topSchools.map((school, index) => (
                <div
                  key={school.id}
                  className="flex flex-col items-center gap-2 rounded-lg border border-border bg-secondary/50 p-4 text-center"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-chart-5/10 font-mono text-lg font-bold text-chart-5">
                    {index + 1}
                  </div>
                  <h4 className="text-sm font-medium leading-tight text-foreground">
                    {school.name}
                  </h4>
                  <div className="flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 text-chart-5" />
                    <span className="font-mono text-sm font-semibold text-foreground">
                      {school.rating}
                    </span>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {school.activitiesCompleted} activities
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Proposal Impact Summary */}
        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="py-8">
            <div className="mx-auto max-w-2xl text-center">
              <h3 className="font-mono text-xl font-bold text-foreground">
                Impact Summary for Government Review
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                This digital tracking platform enables real-time monitoring of {stats.activeClubs.toLocaleString()} active eco-clubs
                across {stats.totalSchools.toLocaleString()} schools in Maharashtra, engaging {stats.totalParticipation.toLocaleString()} students
                in environmental activities every month. The platform provides transparent, data-driven insights to help
                Block and District Education Officers ensure compliance with the Government Resolution dated 06 February 2026
                and recognize outstanding eco-club initiatives.
              </p>
              <div className="mt-6 flex justify-center gap-3">
                <Button className="gap-2">
                  <FileText className="h-4 w-4" />
                  Download Full Report
                </Button>
                <Button variant="outline" className="gap-2">
                  <Download className="h-4 w-4" />
                  Export as CSV
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  )
}
