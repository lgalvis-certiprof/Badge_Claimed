import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface KpiCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  color: 'blue' | 'purple' | 'gray' | 'yellow';
}

export const KpiCard: React.FC<KpiCardProps> = ({ title, value, icon, color }) => {
  const colorClasses = {
    blue: 'bg-blue-100 text-blue-700 border-blue-200',
    purple: 'bg-purple-100 text-purple-700 border-purple-200', 
    gray: 'bg-gray-100 text-gray-700 border-gray-200',
    yellow: 'bg-yellow-100 text-yellow-700 border-yellow-200'
  };

  const iconColorClasses = {
    blue: 'bg-blue-500 text-white',
    purple: 'bg-purple-500 text-white',
    gray: 'bg-gray-500 text-white', 
    yellow: 'bg-yellow-500 text-white'
  };

  return (
    <Card className={cn('border-2', colorClasses[color])}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-2">
              {title}
            </p>
            <div className="text-3xl font-bold">
              {value.toLocaleString()}
            </div>
          </div>
          <div className={cn('p-3 rounded-full', iconColorClasses[color])}>
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};