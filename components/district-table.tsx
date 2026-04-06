"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { mockDistrictStats } from "@/lib/eco-club-data"

export function DistrictTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">District-wise Eco-Club Performance</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="pb-3 pr-4 text-left font-medium text-muted-foreground">District</th>
                <th className="pb-3 pr-4 text-right font-medium text-muted-foreground">Schools</th>
                <th className="pb-3 pr-4 text-right font-medium text-muted-foreground">Active Clubs</th>
                <th className="pb-3 pr-4 text-left font-medium text-muted-foreground">Coverage</th>
                <th className="pb-3 pr-4 text-right font-medium text-muted-foreground">Activities/Mo</th>
                <th className="pb-3 text-right font-medium text-muted-foreground">Students</th>
              </tr>
            </thead>
            <tbody>
              {mockDistrictStats.map((district) => {
                const coverage = Math.round(
                  (district.activeEcoClubs / district.totalSchools) * 100
                )
                return (
                  <tr
                    key={district.district}
                    className="border-b border-border last:border-0"
                  >
                    <td className="py-3 pr-4 font-medium text-foreground">
                      {district.district}
                    </td>
                    <td className="py-3 pr-4 text-right font-mono text-foreground">
                      {district.totalSchools.toLocaleString()}
                    </td>
                    <td className="py-3 pr-4 text-right font-mono text-foreground">
                      {district.activeEcoClubs.toLocaleString()}
                    </td>
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-2">
                        <Progress value={coverage} className="h-2 w-20" />
                        <span className="font-mono text-xs text-muted-foreground">
                          {coverage}%
                        </span>
                      </div>
                    </td>
                    <td className="py-3 pr-4 text-right font-mono text-foreground">
                      {district.activitiesThisMonth.toLocaleString()}
                    </td>
                    <td className="py-3 text-right font-mono text-foreground">
                      {district.studentParticipation.toLocaleString()}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
