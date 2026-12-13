'use client';

import MobileLayout from '@/components/layout/MobileLayout';
import DashboardOverview from '@/components/dashboard/DashboardOverview';
import FuelStationMap from '@/components/dashboard/FuelStationMap';

export default function DashboardPage() {
  return (
    <MobileLayout>
      <div style={{ marginBottom: '1.5rem' }}>
        <DashboardOverview />
      </div>

      <div>
        <FuelStationMap />
      </div>
    </MobileLayout>
  );
}
