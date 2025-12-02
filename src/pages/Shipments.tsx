import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MapPin, Navigation, Clock, Package } from 'lucide-react';

const shipments = [
  {
    id: 'SH-2024-001',
    customer: 'Acme Corp',
    origin: 'Dallas, TX',
    destination: 'New York, NY',
    status: 'in-transit',
    currentLocation: 'Memphis, TN',
    eta: '2 hours',
    progress: 75,
  },
  {
    id: 'SH-2024-002',
    customer: 'Global Industries',
    origin: 'Seattle, WA',
    destination: 'Los Angeles, CA',
    status: 'delivered',
    currentLocation: 'Los Angeles, CA',
    eta: 'Delivered',
    progress: 100,
  },
  {
    id: 'SH-2024-003',
    customer: 'Tech Solutions',
    origin: 'Boston, MA',
    destination: 'Chicago, IL',
    status: 'pending',
    currentLocation: 'Boston, MA',
    eta: '1 day',
    progress: 0,
  },
  {
    id: 'SH-2024-004',
    customer: 'Retail Plus',
    origin: 'Miami, FL',
    destination: 'Houston, TX',
    status: 'delayed',
    currentLocation: 'New Orleans, LA',
    eta: '3 hours',
    progress: 60,
  },
  {
    id: 'SH-2024-005',
    customer: 'Manufacturing Co',
    origin: 'Denver, CO',
    destination: 'Phoenix, AZ',
    status: 'in-transit',
    currentLocation: 'Albuquerque, NM',
    eta: '5 hours',
    progress: 50,
  },
];

const statusConfig = {
  'in-transit': { label: 'In Transit', className: 'bg-blue-100 text-blue-700 hover:bg-blue-100' },
  delivered: { label: 'Delivered', className: 'bg-green-100 text-green-700 hover:bg-green-100' },
  pending: { label: 'Pending', className: 'bg-yellow-100 text-yellow-700 hover:bg-yellow-100' },
  delayed: { label: 'Delayed', className: 'bg-red-100 text-red-700 hover:bg-red-100' },
};

export default function Shipments() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredShipments = shipments.filter(
    (shipment) =>
      shipment.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shipment.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shipment.destination.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Shipment Tracking</h1>
          <p className="mt-1 text-sm text-gray-600">
            Monitor real-time location and status of all shipments
          </p>
        </div>
        <Button>
          <Package className="mr-2 h-4 w-4" />
          New Shipment
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>All Shipments</CardTitle>
            <Input
              placeholder="Search shipments..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-64"
            />
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredShipments.map((shipment) => (
              <div
                key={shipment.id}
                className="rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="text-lg font-semibold text-gray-900">{shipment.id}</h3>
                      <Badge className={statusConfig[shipment.status as keyof typeof statusConfig].className}>
                        {statusConfig[shipment.status as keyof typeof statusConfig].label}
                      </Badge>
                    </div>
                    <p className="mt-1 text-sm text-gray-600">{shipment.customer}</p>
                  </div>
                  <Button variant="outline" size="sm">
                    <Navigation className="mr-2 h-4 w-4" />
                    Track on Map
                  </Button>
                </div>

                <div className="grid gap-4 md:grid-cols-3 mb-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-xs font-medium text-gray-500">Origin</p>
                      <p className="text-sm font-medium text-gray-900">{shipment.origin}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Navigation className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div>
                      <p className="text-xs font-medium text-gray-500">Current Location</p>
                      <p className="text-sm font-medium text-gray-900">{shipment.currentLocation}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <p className="text-xs font-medium text-gray-500">Destination</p>
                      <p className="text-sm font-medium text-gray-900">{shipment.destination}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-600">ETA: {shipment.eta}</span>
                    </div>
                    <span className="font-medium text-gray-900">{shipment.progress}%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-gray-200">
                    <div
                      className="h-2 rounded-full bg-blue-600 transition-all"
                      style={{ width: `${shipment.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
