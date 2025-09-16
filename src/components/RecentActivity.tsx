import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getUserStats } from "@/data/badges";
import { cn } from "@/lib/utils";

export function RecentActivity() {
  const stats = getUserStats();

  if (stats.recentClaims.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span>📈</span>
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-center py-8">
            No recent badge activity
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span>📈</span>
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {stats.recentClaims.map((badge, index) => (
          <div 
            key={badge.id}
            className={cn(
              "flex items-center gap-4 p-3 rounded-lg transition-all duration-200",
              "bg-card hover:bg-accent/50 border border-transparent hover:border-accent",
              "cursor-pointer"
            )}
          >
            <div className="text-2xl">{badge.icon}</div>
            <div className="flex-1 min-w-0">
              <div className="font-semibold truncate">{badge.title}</div>
              <div className="text-sm text-muted-foreground">
                Claimed {new Date(badge.claimedDate || '').toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric'
                })}
              </div>
            </div>
            <div className={cn(
              "text-xs px-2 py-1 rounded-full font-medium uppercase tracking-wide",
              badge.tier === 'bronze' && "bg-amber-500/20 text-amber-400",
              badge.tier === 'silver' && "bg-slate-500/20 text-slate-400", 
              badge.tier === 'gold' && "bg-yellow-500/20 text-yellow-400",
              badge.tier === 'platinum' && "bg-purple-500/20 text-purple-400"
            )}>
              {badge.tier}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}