import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MapPin, Navigation, Clock, Truck, Phone, User, FileText } from 'lucide-react';

const dispatches = [
  {
    id: 'DSP-2024-001',
    quoteId: 'QT-2024-002',
    customer: 'Global Industries',
    carrier: 'Swift Transport',
    driver: 'Mike Johnson',
    driverPhone: '+1 (555) 123-4567',
    origin: 'Seattle, WA',
    destination: 'Los Angeles, CA',
    status: 'in-transit',
    currentLocation: 'Sacramento, CA',
    eta: '4 hours',
    progress: 75,
    pickupDate: '2024-01-14',
    deliveryDate: '2024-01-15',
    rate: '$1,720',
  },
  {
    id: 'DSP-2024-002',
    quoteId: 'QT-2024-006',
    customer: 'Supply Chain Inc',
    carrier: 'Express Logistics',
    driver: 'Sarah Williams',
    driverPhone: '+1 (555) 234-5678',
    origin: 'Atlanta, GA',
    destination: 'Orlando, FL',
    status: 'delivered',
    currentLocation: 'Orlando, FL',
    eta: 'Delivered',
    progress: 100,
    pickupDate: '2024-01-13',
    deliveryDate: '2024-01-13',
    rate: '$920',
  },
  {
    id: 'DSP-2024-003',
    quoteId: 'QT-2024-004',
    customer: 'Retail Plus',
    carrier: 'Prime Freight',
    driver: 'Tom Davis',
    driverPhone: '+1 (555) 345-6789',
    origin: 'Miami, FL',
    destination: 'Houston, TX',
    status: 'picked-up',
    currentLocation: 'New Orleans, LA',
    eta: '6 hours',
    progress: 50,
    pickupDate: '2024-01-15',
    deliveryDate: '2024-01-16',
    rate: '$1,950',
  },
  {
    id: 'DSP-2024-004',
    quoteId: 'QT-2024-009',
    customer: 'Tech Solutions',
    carrier: 'Rapid Carriers',
    driver: 'James Wilson',
    driverPhone: '+1 (555) 456-7890',
    origin: 'Boston, MA',
    destination: 'Chicago, IL',
    status: 'delayed',
    currentLocation: 'Cleveland, OH',
    eta: '8 hours (delayed)',
    progress: 60,
    pickupDate: '2024-01-15',
    deliveryDate: '2024-01-16',
    rate: '$1,580',
  },
  {
    id: 'DSP-2024-005',
    quoteId: 'QT-2024-010',
    customer: 'Manufacturing Co',
    carrier: 'National Trucking',
    driver: 'Pending Assignment',
    driverPhone: '-',
    origin: 'Denver, CO',
    destination: 'Phoenix, AZ',
    status: 'booked',
    currentLocation: 'Denver, CO',
    eta: 'Pickup: Tomorrow',
    progress: 0,
    pickupDate: '2024-01-17',
    deliveryDate: '2024-01-18',
    rate: '$1,320',
  },
];

const statusConfig = {
  'booked': { label: 'Booked', className: 'bg-purple-100 text-purple-700 hover:bg-purple-100' },
  'picked-up': { label: 'Picked Up', className: 'bg-blue-100 text-blue-700 hover:bg-blue-100' },
  'in-transit': { label: 'In Transit', className: 'bg-cyan-100 text-cyan-700 hover:bg-cyan-100' },
  'delivered': { label: 'Delivered', className: 'bg-green-100 text-green-700 hover:bg-green-100' },
  'delayed': { label: 'Delayed', className: 'bg-red-100 text-red-700 hover:bg-red-100' },
};

export default function Dispatches() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDispatches = dispatches.filter(
    (dispatch) =>
      dispatch.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dispatch.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dispatch.carrier.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dispatch.destination.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dispatch Board</h1>
          <p className="mt-1 text-sm text-gray-600">
            Real-time tracking and management of active dispatches
          </p>
        </div>
        <Button>
          <Truck className="mr-2 h-4 w-4" />
          New Dispatch
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-5">
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-purple-600">3</div>
            <p className="text-sm text-gray-600">Booked</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-blue-600">5</div>
            <p className="text-sm text-gray-600">Picked Up</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-cyan-600">12</div>
            <p className="text-sm text-gray-600">In Transit</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-red-600">2</div>
            <p className="text-sm text-gray-600">Delayed</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-green-600">28</div>
            <p className="text-sm text-gray-600">Delivered Today</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Active Dispatches</CardTitle>
            <Input
              placeholder="Search dispatches..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-64"
            />
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredDispatches.map((dispatch) => (
              <div
                key={dispatch.id}
                className="rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="text-lg font-semibold text-gray-900">{dispatch.id}</h3>
                      <Badge className={statusConfig[dispatch.status as keyof typeof statusConfig].className}>
                        {statusConfig[dispatch.status as keyof typeof statusConfig].label}
                      </Badge>
                      <span className="text-sm text-gray-500">• {dispatch.quoteId}</span>
                    </div>
                    <p className="mt-1 text-sm text-gray-600">{dispatch.customer}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <FileText className="mr-2 h-4 w-4" />
                      BOL
                    </Button>
                    <Button variant="outline" size="sm">
                      <Navigation className="mr-2 h-4 w-4" />
                      Track
                    </Button>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-4 mb-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-xs font-medium text-gray-500">Origin</p>
                      <p className="text-sm font-medium text-gray-900">{dispatch.origin}</p>
                      <p className="text-xs text-gray-500">Pickup: {dispatch.pickupDate}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Navigation className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div>
                      <p className="text-xs font-medium text-gray-500">Current Location</p>
                      <p className="text-sm font-medium text-gray-900">{dispatch.currentLocation}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <p className="text-xs font-medium text-gray-500">Destination</p>
                      <p className="text-sm font-medium text-gray-900">{dispatch.destination}</p>
                      <p className="text-xs text-gray-500">Delivery: {dispatch.deliveryDate}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Truck className="h-5 w-5 text-purple-600 mt-0.5" />
                    <div>
                      <p className="text-xs font-medium text-gray-500">Carrier</p>
                      <p className="text-sm font-medium text-gray-900">{dispatch.carrier}</p>
                      <p className="text-xs text-green-600 font-medium">{dispatch.rate}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg mb-4">
                  <div className="flex items-center gap-3">
                    <User className="h-4 w-4 text-gray-500" />
                    <span className="text-sm font-medium text-gray-700">{dispatch.driver}</span>
                  </div>
                  {dispatch.driverPhone !== '-' && (
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-gray-500" />
                      <span className="text-sm text-gray-600">{dispatch.driverPhone}</span>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-600">ETA: {dispatch.eta}</span>
                    </div>
                    <span className="font-medium text-gray-900">{dispatch.progress}%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-gray-200">
                    <div
                      className={`h-2 rounded-full transition-all ${
                        dispatch.status === 'delayed' ? 'bg-red-500' : 
                        dispatch.status === 'delivered' ? 'bg-green-500' : 'bg-blue-600'
                      }`}
                      style={{ width: `${dispatch.progress}%` }}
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
