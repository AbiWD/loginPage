import MockAdapter from 'axios-mock-adapter';
import { api } from './axios';

// This sets the mock adapter on the default instance
export const mock = new MockAdapter(api, { delayResponse: 800 });

// Mock Login
mock.onPost('/auth/login').reply((config) => {
  const { email, password } = JSON.parse(config.data);

  if (email === 'Admin' && password === 'Admin@123') {
    return [
      200,
      {
        id: '1',
        name: 'Admin User',
        role: 'admin',
        username: 'Admin',
      },
    ];
  }

  if (email === 'User' && password === 'User@123') {
    return [
      200,
      {
        id: '2',
        name: 'Standard User',
        role: 'user',
        username: 'User',
      },
    ];
  }

  return [401, { message: 'Invalid credentials' }];
});

// Mock getMe
mock.onGet('/auth/me').reply(() => {
  return [401, { message: 'Not authenticated' }];
});

// Mock Logout
mock.onPost('/auth/logout').reply(200);

// --- React Query Mock Data ---

mock.onGet('/api/admin/stats').reply(200, {
  stats: [
    { label: 'Total Users', value: '1,234', className: 'bg-blue-500 text-white' },
    { label: 'Active Sessions', value: '89', className: 'bg-green-500 text-white' },
    { label: 'Revenue', value: '$12,345', className: 'bg-purple-500 text-white' },
  ],
  recentActivity: [
    { message: 'User "john_doe" logged in', timestamp: '2 minutes ago' },
    { message: 'New user registration: "jane_smith"', timestamp: '5 minutes ago' },
    { message: 'System backup completed', timestamp: '1 hour ago' },
  ]
});

mock.onGet('/api/user/activity').reply(200, {
  stats: [
    { label: 'Total Orders', value: '24' },
    { label: 'Reviews Given', value: '12' },
    { label: 'Wishlist Items', value: '8' },
  ],
  activityItems: [
    { message: 'Profile updated successfully', time: '2 hours ago', colorClass: 'bg-green-500' },
    { message: 'Order #1234 placed', time: '1 day ago', colorClass: 'bg-blue-500' },
    { message: 'Password changed', time: '3 days ago', colorClass: 'bg-purple-500' },
  ]
});
