import React from 'react';
import { useAppContext } from '@/contexts/AppContext';
import Auth from '@/components/Auth';
import Dashboard from '@/pages/Dashboard';

const AppLayout: React.FC = () => {
  const { isAuthenticated } = useAppContext();

  if (!isAuthenticated) {
    return <Auth />;
  }

  return <Dashboard />;
};

export default AppLayout;