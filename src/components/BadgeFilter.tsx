import { Button } from "@/components/ui/button";
import { categories } from "@/data/badges";
import { cn } from "@/lib/utils";

interface BadgeFilterProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export function BadgeFilter({ selectedCategory, onCategoryChange }: BadgeFilterProps) {
  const categoryIcons = {
    all: '🏆',
    achievement: '🎖️',
    skill: '🎯',
    milestone: '🚀',
    special: '👑'
  };

  const categoryLabels = {
    all: 'All Badges',
    achievement: 'Achievements',
    skill: 'Skills',
    milestone: 'Milestones',
    special: 'Special'
  };

  return (
    <div className="flex flex-wrap gap-3 mb-8">
      {categories.map((category) => (
        <Button
          key={category}
          variant={selectedCategory === category ? "default" : "outline"}
          onClick={() => onCategoryChange(category)}
          className={cn(
            "flex items-center gap-2 transition-all duration-200",
            selectedCategory === category 
              ? "bg-primary text-primary-foreground shadow-lg transform scale-105" 
              : "hover:scale-105 hover:bg-accent"
          )}
        >
          <span className="text-sm">
            {categoryIcons[category as keyof typeof categoryIcons]}
          </span>
          {categoryLabels[category as keyof typeof categoryLabels]}
        </Button>
      ))}
    </div>
  );
}