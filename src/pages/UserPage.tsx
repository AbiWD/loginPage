import React from 'react';
import { Button, Card } from '../components/ui';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { useSelector } from 'react-redux';
import type { RootState } from '../store/store';
import { useQuery } from '@tanstack/react-query';
import { getUserActivity } from '../services/dataService';

const quickActions = [
  { label: 'Update Profile', variant: 'primary' },
  { label: 'View Orders', variant: 'success' },
  { label: 'Support Tickets', variant: 'secondary' },
  { label: 'Settings', variant: 'ghost', customClass: 'text-white bg-orange-600 hover:bg-orange-700' },
];

const ActivityRow: React.FC<{ message: string; time: string; colorClass: string }> = ({ message, time, colorClass }) => (
  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
    <div className={`w-2 h-2 rounded-full ${colorClass}`} />
    <div className="flex-1">
      <p className="text-gray-800">{message}</p>
      <p className="text-sm text-gray-500">{time}</p>
    </div>
  </div>
);

const UserPage: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);

  const { data, isLoading, isError } = useQuery({
    queryKey: ['userActivity'],
    queryFn: getUserActivity,
  });

  return (
    <DashboardLayout title="User Dashboard" subtitle="Your latest activity and account snapshot.">
      <div className="max-w-4xl mx-auto space-y-6">
        <Card>
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
              {user?.name?.[0] || 'U'}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Welcome back, {user?.name || 'User'}!</h1>
              <p className="text-gray-600">Member since January 2024</p>
            </div>
          </div>
        </Card>

        {isLoading ? (
          <div className="flex justify-center items-center h-32">
            <p className="text-gray-500 font-medium">Loading dashboard data...</p>
          </div>
        ) : isError || !data ? (
          <div className="flex justify-center items-center h-32">
            <p className="text-red-500 font-medium">Failed to load dashboard data.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <Card title="Quick Actions">
                <div className="grid grid-cols-2 gap-4">
                  {quickActions.map((action) => (
                    <Button
                      key={action.label}
                      variant={action.variant as 'primary' | 'success' | 'secondary' | 'ghost'}
                      className={action.customClass ?? ''}
                    >
                      {action.label}
                    </Button>
                  ))}
                </div>
              </Card>

              <Card title="Recent Activity">
                <div className="space-y-4">
                  {data.activityItems.map((item: any) => (
                    <ActivityRow key={item.message} message={item.message} time={item.time} colorClass={item.colorClass} />
                  ))}
                </div>
              </Card>
            </div>

            <div className="space-y-6">
              <Card title="Account Status">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Account Type</span>
                    <span className="font-medium">Premium</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status</span>
                    <span className="text-green-600 font-medium">Active</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Last Login</span>
                    <span className="font-medium">Today</span>
                  </div>
                </div>
              </Card>

              <Card title="Notifications">
                <div className="space-y-3">
                  <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <p className="text-sm text-yellow-800">Your subscription renews in 5 days</p>
                  </div>
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-sm text-blue-800">New feature available!</p>
                  </div>
                </div>
              </Card>

              <Card title="Quick Stats">
                <div className="space-y-3">
                  {data.stats.map((item: any) => (
                    <div key={item.label} className="flex justify-between">
                      <span className="text-gray-600">{item.label}</span>
                      <span className="font-bold">{item.value}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default UserPage;
