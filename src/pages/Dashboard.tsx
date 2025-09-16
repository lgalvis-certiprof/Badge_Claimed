import { Layout } from '@/components/Layout';
import { KpiCard } from '@/components/KpiCard';
import { useI18n } from '@/context/I18nContext';
import { storage } from '@/lib/storage';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setLoading } from '@/store/appSlice';
import { Award, CheckCircle, Share2, Clock } from 'lucide-react';
import { useEffect } from 'react';

export default function Dashboard() {
  const { t } = useI18n();
  const dispatch = useAppDispatch();
  const isLoading = useAppSelector((state) => state.app.isLoading);
  const kpis = storage.getKPIs();

  useEffect(() => {
    // Simulate loading state
    dispatch(setLoading(true));
    const timer = setTimeout(() => {
      dispatch(setLoading(false));
    }, 500);
    return () => clearTimeout(timer);
  }, [dispatch]);

  if (isLoading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">{t.dashboard.loading}</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{t.navbar.dashboard}</h1>
          <p className="text-muted-foreground">
            {t.dashboard.description}
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          <KpiCard
            title={t.kpi.issued}
            value={kpis.issued}
            icon={<Award className="h-6 w-6" />}
            color="blue"
          />
          <KpiCard
            title={t.kpi.accepted}
            value={kpis.accepted}
            icon={<CheckCircle className="h-6 w-6" />}
            color="purple"
          />
          <KpiCard
            title={t.kpi.shared}
            value={kpis.shared}
            icon={<Share2 className="h-6 w-6" />}
            color="gray"
          />
          <KpiCard
            title={t.kpi.pending}
            value={kpis.pending}
            icon={<Clock className="h-6 w-6" />}
            color="yellow"
          />
        </div>

        {/* Additional dashboard content could go here */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-6 border rounded-lg bg-card">
            <h3 className="text-xl font-semibold mb-4">{t.dashboard.recentActivity}</h3>
            <p className="text-muted-foreground">
              {t.dashboard.recentActivityDescription}
            </p>
          </div>
          <div className="p-6 border rounded-lg bg-card">
            <h3 className="text-xl font-semibold mb-4">{t.dashboard.quickActions}</h3>
            <p className="text-muted-foreground">
              {t.dashboard.quickActionsDescription}
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}