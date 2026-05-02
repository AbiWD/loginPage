import React from 'react';
import { Button, Card } from '../components/ui';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { useQuery } from '@tanstack/react-query';
import { getAdminStats } from '../services/dataService';

const actions = [
  { label: 'Manage Users', variant: 'primary' },
  { label: 'View Reports', variant: 'success' },
  { label: 'System Settings', variant: 'ghost', customClass: 'text-white bg-purple-600 hover:bg-purple-700' },
  { label: 'Security Logs', variant: 'danger' },
];

const StatCard: React.FC<{ label: string; value: string; className: string }> = ({ label, value, className }) => (
  <Card className={`${className} p-6 rounded-lg shadow-none`}>
    <h3 className="text-lg font-semibold mb-2">{label}</h3>
    <p className="text-3xl font-bold">{value}</p>
  </Card>
);

const ActivityItem: React.FC<{ message: string; timestamp: string }> = ({ message, timestamp }) => (
  <div className="p-4 border-b last:border-b-0">
    <p className="text-gray-600">{message}</p>
    <p className="text-sm text-gray-400">{timestamp}</p>
  </div>
);

const AdminPage: React.FC = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['adminStats'],
    queryFn: getAdminStats,
  });

  if (isLoading) {
    return (
      <DashboardLayout title="Admin Dashboard">
        <div className="flex justify-center items-center h-64">
          <p className="text-xl font-semibold text-gray-500">Loading admin data...</p>
        </div>
      </DashboardLayout>
    );
  }

  if (isError || !data) {
    return (
      <DashboardLayout title="Admin Dashboard">
        <div className="flex justify-center items-center h-64">
          <p className="text-xl font-semibold text-red-500">Failed to load admin data.</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Admin Dashboard">
      <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.stats.map((stat: any) => (
            <StatCard key={stat.label} label={stat.label} value={stat.value} className={stat.className} />
          ))}
        </div>

        <Card title="Admin Actions" className="bg-gray-50">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {actions.map((action) => (
              <Button
                key={action.label}
                variant={action.variant as 'primary' | 'success' | 'ghost' | 'danger'}
                className={action.customClass ?? ''}
              >
                {action.label}
              </Button>
            ))}
          </div>
        </Card>

        <div>
          <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
          <Card className="border rounded-lg p-0 overflow-hidden">
            {data.recentActivity.map((item: any) => (
              <ActivityItem key={item.message} message={item.message} timestamp={item.timestamp} />
            ))}
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminPage;
