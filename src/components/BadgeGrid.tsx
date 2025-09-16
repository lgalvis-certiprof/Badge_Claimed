import { Badge } from "@/data/badges";
import { BadgeCard } from "./BadgeCard";
import { BadgeModal } from "./BadgeModal";
import { useState } from "react";

interface BadgeGridProps {
  badges: Badge[];
}

export function BadgeGrid({ badges }: BadgeGridProps) {
  const [selectedBadge, setSelectedBadge] = useState<Badge | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {badges.map((badge) => (
          <BadgeCard 
            key={badge.id} 
            badge={badge}
            onClick={() => setSelectedBadge(badge)}
          />
        ))}
      </div>

      <BadgeModal 
        badge={selectedBadge}
        open={selectedBadge !== null}
        onClose={() => setSelectedBadge(null)}
      />
    </>
  );
}