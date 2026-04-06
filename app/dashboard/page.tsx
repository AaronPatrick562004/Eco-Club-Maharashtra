import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ActivityLogForm } from "@/components/activity-log-form"
import { ActivityList } from "@/components/activity-list"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Leaf,
  Users,
  CalendarCheck,
  Star,
  School,
  User,
  MapPin,
} from "lucide-react"
import { mockSchools } from "@/lib/eco-club-data"

export default function SchoolDashboardPage() {
  // Simulating a logged-in school
  const school = mockSchools[0]
  const monthlyTarget = 1
  const monthsElapsed = 6
  const completionRate = Math.round((school.activitiesCompleted / (monthlyTarget * monthsElapsed)) * 100)

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        {/* School Header */}
        <div className="mb-8">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
              <School className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-mono text-2xl font-bold text-foreground">
                {school.name}
              </h1>
              <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {school.block}, {school.district}
                </span>
                <span className="flex items-center gap-1">
                  <User className="h-3.5 w-3.5" />
                  Coordinator: {school.coordinator}
                </span>
                <Badge variant="outline" className="capitalize">
                  {school.type} School
                </Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Card>
            <CardContent className="flex items-center gap-3 pt-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Leaf className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Eco-Club Status</p>
                <p className="font-mono text-lg font-bold text-foreground">
                  {school.ecoClubFormed ? "Active" : "Inactive"}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-3 pt-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-chart-2/10">
                <Users className="h-5 w-5 text-chart-2" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Student Volunteers</p>
                <p className="font-mono text-lg font-bold text-foreground">
                  {school.studentVolunteers}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-3 pt-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-chart-4/10">
                <CalendarCheck className="h-5 w-5 text-chart-4" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Activities Done</p>
                <p className="font-mono text-lg font-bold text-foreground">
                  {school.activitiesCompleted}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-3 pt-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-chart-5/10">
                <Star className="h-5 w-5 text-chart-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Rating</p>
                <p className="font-mono text-lg font-bold text-foreground">
                  {school.rating}/5.0
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Monthly Compliance */}
        <Card className="mb-8">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Monthly Activity Compliance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                {school.activitiesCompleted} of {monthlyTarget * monthsElapsed} required activities
                completed
              </span>
              <span className="font-mono font-semibold text-foreground">{completionRate}%</span>
            </div>
            <Progress value={completionRate} className="mt-2 h-2" />
            <p className="mt-2 text-xs text-muted-foreground">
              Minimum 1 activity per month is mandatory as per GR dated 06 February 2026.
            </p>
          </CardContent>
        </Card>

        {/* Main Content Grid */}
        <div className="grid gap-8 lg:grid-cols-2">
          <ActivityLogForm />
          <ActivityList schoolId={school.id} />
        </div>
      </main>
      <Footer />
    </div>
  )
}
