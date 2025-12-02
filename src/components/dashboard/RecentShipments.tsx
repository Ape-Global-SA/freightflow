import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Package } from 'lucide-react';

const shipments = [
  {
    id: 'SH-2024-001',
    customer: 'Acme Corp',
    destination: 'New York, NY',
    status: 'in-transit',
    eta: '2 hours',
  },
  {
    id: 'SH-2024-002',
    customer: 'Global Industries',
    destination: 'Los Angeles, CA',
    status: 'delivered',
    eta: 'Delivered',
  },
  {
    id: 'SH-2024-003',
    customer: 'Tech Solutions',
    destination: 'Chicago, IL',
    status: 'pending',
    eta: '1 day',
  },
  {
    id: 'SH-2024-004',
    customer: 'Retail Plus',
    destination: 'Houston, TX',
    status: 'delayed',
    eta: '3 hours',
  },
  {
    id: 'SH-2024-005',
    customer: 'Manufacturing Co',
    destination: 'Phoenix, AZ',
    status: 'in-transit',
    eta: '5 hours',
  },
];

const statusConfig = {
  'in-transit': { label: 'In Transit', className: 'bg-blue-100 text-blue-700 hover:bg-blue-100' },
  delivered: { label: 'Delivered', className: 'bg-green-100 text-green-700 hover:bg-green-100' },
  pending: { label: 'Pending', className: 'bg-yellow-100 text-yellow-700 hover:bg-yellow-100' },
  delayed: { label: 'Delayed', className: 'bg-red-100 text-red-700 hover:bg-red-100' },
};

export default function RecentShipments() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Shipments</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {shipments.map((shipment) => (
            <div
              key={shipment.id}
              className="flex items-center justify-between rounded-lg border border-gray-200 p-4 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="rounded-lg bg-gray-100 p-2">
                  <Package className="h-5 w-5 text-gray-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">{shipment.id}</p>
                  <p className="text-sm text-gray-600">{shipment.customer}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{shipment.destination}</p>
                  <p className="text-xs text-gray-500">ETA: {shipment.eta}</p>
                </div>
                <Badge className={statusConfig[shipment.status as keyof typeof statusConfig].className}>
                  {statusConfig[shipment.status as keyof typeof statusConfig].label}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
