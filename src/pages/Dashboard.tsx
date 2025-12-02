import { Package, Clock, CheckCircle, DollarSign } from 'lucide-react';
import MetricCard from '@/components/dashboard/MetricCard';
import RevenueChart from '@/components/dashboard/RevenueChart';
import RecentShipments from '@/components/dashboard/RecentShipments';

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-600">
          Welcome back! Here's what's happening with your freight operations.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Active Shipments"
          value={156}
          change="+12% from last month"
          changeType="positive"
          icon={Package}
          iconColor="bg-blue-100 text-blue-600"
        />
        <MetricCard
          title="Pending Orders"
          value={43}
          change="+5% from last month"
          changeType="positive"
          icon={Clock}
          iconColor="bg-yellow-100 text-yellow-600"
        />
        <MetricCard
          title="Delivered Today"
          value={28}
          change="+8% from yesterday"
          changeType="positive"
          icon={CheckCircle}
          iconColor="bg-green-100 text-green-600"
        />
        <MetricCard
          title="Monthly Revenue"
          value="$88,450"
          change="+15% from last month"
          changeType="positive"
          icon={DollarSign}
          iconColor="bg-purple-100 text-purple-600"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <RevenueChart />
        <RecentShipments />
      </div>
    </div>
  );
}
