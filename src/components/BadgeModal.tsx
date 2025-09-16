import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/data/badges";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

interface BadgeModalProps {
  badge: Badge | null;
  open: boolean;
  onClose: () => void;
}

export function BadgeModal({ badge, open, onClose }: BadgeModalProps) {
  if (!badge) return null;

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'bronze':
        return 'text-amber-500';
      case 'silver':
        return 'text-slate-400';
      case 'gold':
        return 'text-yellow-500';
      case 'platinum':
        return 'text-purple-400';
      default:
        return 'text-muted-foreground';
    }
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common':
        return 'text-gray-400';
      case 'rare':
        return 'text-blue-400';
      case 'epic':
        return 'text-purple-400';
      case 'legendary':
        return 'text-yellow-400';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center">
            <div className="text-6xl mb-4">{badge.icon}</div>
            {badge.title}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          <div className="text-center">
            <p className="text-muted-foreground mb-4">
              {badge.description}
            </p>
            
            <div className="flex justify-center gap-4 text-sm">
              <div className="flex flex-col items-center">
                <span className="text-muted-foreground mb-1">Tier</span>
                <span className={cn("font-semibold capitalize", getTierColor(badge.tier))}>
                  {badge.tier}
                </span>
              </div>
              
              <div className="flex flex-col items-center">
                <span className="text-muted-foreground mb-1">Rarity</span>
                <span className={cn("font-semibold capitalize", getRarityColor(badge.rarity))}>
                  {badge.rarity}
                </span>
              </div>
              
              <div className="flex flex-col items-center">
                <span className="text-muted-foreground mb-1">Category</span>
                <span className="font-semibold capitalize text-primary">
                  {badge.category}
                </span>
              </div>
            </div>
          </div>

          {badge.progress && !badge.claimed && (
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span>Progress</span>
                <span className="font-medium">
                  {badge.progress.current} / {badge.progress.total}
                </span>
              </div>
              <Progress 
                value={(badge.progress.current / badge.progress.total) * 100}
                className="h-3"
              />
              <p className="text-xs text-muted-foreground text-center">
                {badge.progress.total - badge.progress.current} more to unlock
              </p>
            </div>
          )}

          {badge.claimed && badge.claimedDate && (
            <div className="text-center p-4 bg-success/10 rounded-lg border border-success/20">
              <div className="text-success font-semibold mb-1">
                ✅ Badge Claimed!
              </div>
              <div className="text-sm text-muted-foreground">
                Earned on {new Date(badge.claimedDate).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
            </div>
          )}

          {!badge.claimed && (
            <div className="text-center p-4 bg-locked/10 rounded-lg border border-locked/20">
              <div className="text-locked-foreground font-semibold mb-1">
                🔒 Badge Locked
              </div>
              <div className="text-sm text-muted-foreground">
                Complete the requirements to unlock this badge
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}