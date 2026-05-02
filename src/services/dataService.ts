import { api } from '../api/axios';

export const getAdminStats = async () => {
  const { data } = await api.get('/api/admin/stats');
  return data;
};

export const getUserActivity = async () => {
  const { data } = await api.get('/api/user/activity');
  return data;
};
