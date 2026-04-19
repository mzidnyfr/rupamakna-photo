import React from 'react';
import VendorDashboard from '@/components/VendorDashboard';
import DashboardLayout from '@/components/DashboardLayout';

const DashboardPage = () => {
  return (
    <DashboardLayout>
      <VendorDashboard />
    </DashboardLayout>
  );
};

export default DashboardPage;