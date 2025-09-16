export interface Badge {
  id: string;
  title: string;
  description: string;
  category: 'achievement' | 'skill' | 'milestone' | 'special';
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
  claimed: boolean;
  claimedDate?: string;
  icon: string;
  progress?: {
    current: number;
    total: number;
  };
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export const badges: Badge[] = [
  {
    id: '1',
    title: 'First Steps',
    description: 'Complete your first task and begin your journey',
    category: 'milestone',
    tier: 'bronze',
    claimed: true,
    claimedDate: '2024-01-15',
    icon: '🎯',
    rarity: 'common'
  },
  {
    id: '2', 
    title: 'Team Player',
    description: 'Collaborate with 10 different team members',
    category: 'skill',
    tier: 'silver',
    claimed: true,
    claimedDate: '2024-02-03',
    icon: '🤝',
    rarity: 'rare'
  },
  {
    id: '3',
    title: 'Innovation Master',
    description: 'Submit 5 innovative solutions that get implemented',
    category: 'achievement',
    tier: 'gold',
    claimed: true,
    claimedDate: '2024-03-20',
    icon: '💡',
    rarity: 'epic'
  },
  {
    id: '4',
    title: 'Speed Demon',
    description: 'Complete 50 tasks in record time',
    category: 'achievement',
    tier: 'platinum',
    claimed: false,
    icon: '⚡',
    progress: {
      current: 32,
      total: 50
    },
    rarity: 'legendary'
  },
  {
    id: '5',
    title: 'Mentor',
    description: 'Help onboard 3 new team members successfully',
    category: 'skill',
    tier: 'gold',
    claimed: true,
    claimedDate: '2024-03-10',
    icon: '🎓',
    rarity: 'epic'
  },
  {
    id: '6',
    title: 'Problem Solver',
    description: 'Resolve 25 critical issues',
    category: 'achievement',
    tier: 'silver',
    claimed: false,
    icon: '🔧',
    progress: {
      current: 18,
      total: 25
    },
    rarity: 'rare'
  },
  {
    id: '7',
    title: 'Early Bird',
    description: 'Be the first to arrive for 30 consecutive days',
    category: 'milestone',
    tier: 'bronze',
    claimed: true,
    claimedDate: '2024-01-28',
    icon: '🌅',
    rarity: 'common'
  },
  {
    id: '8',
    title: 'Knowledge Seeker',
    description: 'Complete 15 training courses',
    category: 'skill',
    tier: 'gold',
    claimed: false,
    icon: '📚',
    progress: {
      current: 8,
      total: 15
    },
    rarity: 'rare'
  },
  {
    id: '9',
    title: 'Perfectionist',
    description: 'Achieve 100% quality score on 10 projects',
    category: 'achievement',
    tier: 'platinum',
    claimed: false,
    icon: '⭐',
    progress: {
      current: 3,
      total: 10
    },
    rarity: 'legendary'
  },
  {
    id: '10',
    title: 'Community Champion',
    description: 'Participate in all company events for 6 months',
    category: 'special',
    tier: 'gold',
    claimed: true,
    claimedDate: '2024-02-14',
    icon: '👑',
    rarity: 'epic'
  }
];

export const categories = ['all', 'achievement', 'skill', 'milestone', 'special'] as const;

export const getUserStats = () => {
  const claimedBadges = badges.filter(badge => badge.claimed);
  const totalBadges = badges.length;
  
  return {
    totalClaimed: claimedBadges.length,
    totalBadges,
    completionRate: Math.round((claimedBadges.length / totalBadges) * 100),
    recentClaims: claimedBadges
      .sort((a, b) => new Date(b.claimedDate || '').getTime() - new Date(a.claimedDate || '').getTime())
      .slice(0, 3)
  };
};