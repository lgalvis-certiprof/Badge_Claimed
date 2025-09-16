import { useState } from "react";
import { badges } from "@/data/badges";
import { BadgeGrid } from "@/components/BadgeGrid";
import { BadgeStats } from "@/components/BadgeStats";
import { BadgeFilter } from "@/components/BadgeFilter";
import { RecentActivity } from "@/components/RecentActivity";

const Index = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredBadges = selectedCategory === 'all' 
    ? badges 
    : badges.filter(badge => badge.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4">
            BadgeClaimed
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Track your achievements, unlock new badges, and showcase your progress
          </p>
        </header>

        {/* Stats Section */}
        <BadgeStats />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Filter */}
            <BadgeFilter 
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />

            {/* Badge Grid */}
            <BadgeGrid badges={filteredBadges} />
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <RecentActivity />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
