import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { getUserStats } from "@/data/badges";

export function BadgeStats() {
  const stats = getUserStats();

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <Card className="bg-gradient-to-br from-primary/20 to-primary/5 border-primary/20">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium text-muted-foreground">Total Claimed</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-primary mb-2">
            {stats.totalClaimed}
          </div>
          <p className="text-xs text-muted-foreground">
            out of {stats.totalBadges} badges
          </p>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-success/20 to-success/5 border-success/20">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium text-muted-foreground">Completion Rate</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-success mb-3">
            {stats.completionRate}%
          </div>
          <Progress 
            value={stats.completionRate} 
            className="h-2 bg-muted"
          />
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-accent/20 to-accent/5 border-accent/20">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium text-muted-foreground">Recent Achievement</CardTitle>
        </CardHeader>
        <CardContent>
          {stats.recentClaims.length > 0 ? (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">{stats.recentClaims[0].icon}</span>
                <div>
                  <div className="font-semibold text-sm">{stats.recentClaims[0].title}</div>
                  <div className="text-xs text-muted-foreground">
                    {new Date(stats.recentClaims[0].claimedDate || '').toLocaleDateString()}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-muted-foreground text-sm">
              No badges claimed yet
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}