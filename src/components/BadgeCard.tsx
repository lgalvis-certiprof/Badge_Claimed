import { Badge } from "@/data/badges";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

interface BadgeCardProps {
  badge: Badge;
  onClick?: () => void;
}

export function BadgeCard({ badge, onClick }: BadgeCardProps) {
  const getTierStyles = (tier: string, claimed: boolean) => {
    if (!claimed) {
      return "bg-locked text-locked-foreground border-locked";
    }
    
    switch (tier) {
      case 'bronze':
        return "bg-gradient-to-br from-amber-600 to-amber-800 text-white border-amber-500";
      case 'silver': 
        return "bg-gradient-to-br from-slate-400 to-slate-600 text-white border-slate-400";
      case 'gold':
        return "bg-gradient-to-br from-yellow-400 to-yellow-600 text-black border-yellow-400";
      case 'platinum':
        return "bg-gradient-to-br from-indigo-400 to-purple-600 text-white border-indigo-400";
      default:
        return "bg-card text-card-foreground border-border";
    }
  };

  const getRarityGlow = (rarity: string, claimed: boolean) => {
    if (!claimed) return "";
    
    switch (rarity) {
      case 'rare':
        return "shadow-[0_0_15px_rgba(59,130,246,0.4)]";
      case 'epic':
        return "shadow-[0_0_20px_rgba(168,85,247,0.5)]";
      case 'legendary':
        return "shadow-[0_0_25px_rgba(251,191,36,0.6)]";
      default:
        return "";
    }
  };

  return (
    <Card 
      className={cn(
        "group cursor-pointer transition-all duration-300 hover:scale-105",
        "border-2 backdrop-blur-sm relative overflow-hidden",
        getTierStyles(badge.tier, badge.claimed),
        getRarityGlow(badge.rarity, badge.claimed),
        badge.claimed ? "badge-shine hover:shadow-lg" : "opacity-60"
      )}
      onClick={onClick}
    >
      <CardContent className="p-6 text-center relative z-10">
        <div className="text-4xl mb-3 filter drop-shadow-lg">
          {badge.icon}
        </div>
        
        <h3 className="font-bold text-lg mb-2 leading-tight">
          {badge.title}
        </h3>
        
        <p className={cn(
          "text-sm mb-4 leading-relaxed",
          badge.claimed ? "opacity-90" : "opacity-70"
        )}>
          {badge.description}
        </p>

        {badge.progress && !badge.claimed && (
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-medium">
              <span>Progress</span>
              <span>{badge.progress.current}/{badge.progress.total}</span>
            </div>
            <Progress 
              value={(badge.progress.current / badge.progress.total) * 100} 
              className="h-2 bg-muted"
            />
          </div>
        )}

        {badge.claimed && badge.claimedDate && (
          <div className="text-xs font-medium opacity-75 mt-3">
            Claimed {new Date(badge.claimedDate).toLocaleDateString()}
          </div>
        )}

        <div className="absolute top-2 right-2">
          <div className={cn(
            "text-xs px-2 py-1 rounded-full font-medium uppercase tracking-wide",
            badge.rarity === 'common' && "bg-gray-500/20 text-gray-300",
            badge.rarity === 'rare' && "bg-blue-500/20 text-blue-300",
            badge.rarity === 'epic' && "bg-purple-500/20 text-purple-300", 
            badge.rarity === 'legendary' && "bg-yellow-500/20 text-yellow-300"
          )}>
            {badge.rarity}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}