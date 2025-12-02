import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Plus, Star, Truck, MapPin, Phone, Mail, DollarSign } from 'lucide-react';

const carriers = [
  {
    id: 1,
    name: 'Swift Transport',
    mcNumber: 'MC-123456',
    dotNumber: 'DOT-7891234',
    email: 'dispatch@swifttransport.com',
    phone: '+1 (555) 111-2222',
    location: 'Dallas, TX',
    rating: 4.8,
    totalLoads: 245,
    onTimeRate: '96%',
    avgRate: '$2.45/mi',
    status: 'preferred',
    equipment: ['Dry Van', 'Reefer'],
  },
  {
    id: 2,
    name: 'Express Logistics',
    mcNumber: 'MC-234567',
    dotNumber: 'DOT-8901234',
    email: 'ops@expresslogistics.com',
    phone: '+1 (555) 222-3333',
    location: 'Atlanta, GA',
    rating: 4.6,
    totalLoads: 189,
    onTimeRate: '94%',
    avgRate: '$2.35/mi',
    status: 'active',
    equipment: ['Dry Van', 'Flatbed'],
  },
  {
    id: 3,
    name: 'Prime Freight',
    mcNumber: 'MC-345678',
    dotNumber: 'DOT-9012345',
    email: 'dispatch@primefreight.com',
    phone: '+1 (555) 333-4444',
    location: 'Chicago, IL',
    rating: 4.9,
    totalLoads: 312,
    onTimeRate: '98%',
    avgRate: '$2.55/mi',
    status: 'preferred',
    equipment: ['Dry Van', 'Reefer', 'Flatbed'],
  },
  {
    id: 4,
    name: 'Rapid Carriers',
    mcNumber: 'MC-456789',
    dotNumber: 'DOT-0123456',
    email: 'booking@rapidcarriers.com',
    phone: '+1 (555) 444-5555',
    location: 'Phoenix, AZ',
    rating: 4.3,
    totalLoads: 156,
    onTimeRate: '91%',
    avgRate: '$2.25/mi',
    status: 'active',
    equipment: ['Dry Van'],
  },
  {
    id: 5,
    name: 'National Trucking',
    mcNumber: 'MC-567890',
    dotNumber: 'DOT-1234567',
    email: 'dispatch@nationaltrucking.com',
    phone: '+1 (555) 555-6666',
    location: 'Denver, CO',
    rating: 4.5,
    totalLoads: 203,
    onTimeRate: '93%',
    avgRate: '$2.40/mi',
    status: 'active',
    equipment: ['Dry Van', 'Reefer'],
  },
  {
    id: 6,
    name: 'Coast to Coast',
    mcNumber: 'MC-678901',
    dotNumber: 'DOT-2345678',
    email: 'ops@coasttocoast.com',
    phone: '+1 (555) 666-7777',
    location: 'Los Angeles, CA',
    rating: 4.1,
    totalLoads: 98,
    onTimeRate: '88%',
    avgRate: '$2.30/mi',
    status: 'inactive',
    equipment: ['Dry Van'],
  },
];

const statusConfig = {
  preferred: { label: 'Preferred', className: 'bg-amber-100 text-amber-700 hover:bg-amber-100' },
  active: { label: 'Active', className: 'bg-green-100 text-green-700 hover:bg-green-100' },
  inactive: { label: 'Inactive', className: 'bg-gray-100 text-gray-700 hover:bg-gray-100' },
};

export default function Carriers() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCarriers = carriers.filter(
    (carrier) =>
      carrier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      carrier.mcNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      carrier.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Carrier Network</h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage carriers, compare rates, and track performance
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Carrier
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-gray-900">48</div>
            <p className="text-sm text-gray-600">Total Carriers</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-amber-600">12</div>
            <p className="text-sm text-gray-600">Preferred</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-green-600">94%</div>
            <p className="text-sm text-gray-600">Avg. On-Time</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-blue-600">$2.38</div>
            <p className="text-sm text-gray-600">Avg. Rate/Mile</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>All Carriers</CardTitle>
            <Input
              placeholder="Search carriers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-64"
            />
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCarriers.map((carrier) => (
              <Card key={carrier.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-12 w-12">
                        <AvatarFallback className="bg-blue-100 text-blue-700 font-semibold">
                          {carrier.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-semibold text-gray-900">{carrier.name}</h3>
                        <div className="flex items-center gap-2">
                          <Badge className={statusConfig[carrier.status as keyof typeof statusConfig].className}>
                            {statusConfig[carrier.status as keyof typeof statusConfig].label}
                          </Badge>
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                            <span className="text-xs font-medium">{carrier.rating}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4 text-sm">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Truck className="h-4 w-4" />
                      <span>{carrier.mcNumber} • {carrier.dotNumber}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="h-4 w-4" />
                      <span>{carrier.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Phone className="h-4 w-4" />
                      <span>{carrier.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Mail className="h-4 w-4" />
                      <span className="truncate">{carrier.email}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {carrier.equipment.map((eq) => (
                      <Badge key={eq} variant="outline" className="text-xs">
                        {eq}
                      </Badge>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-4 border-t border-gray-200">
                    <div className="text-center">
                      <p className="text-lg font-semibold text-gray-900">{carrier.totalLoads}</p>
                      <p className="text-xs text-gray-500">Loads</p>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-semibold text-green-600">{carrier.onTimeRate}</p>
                      <p className="text-xs text-gray-500">On-Time</p>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-semibold text-blue-600">{carrier.avgRate}</p>
                      <p className="text-xs text-gray-500">Avg Rate</p>
                    </div>
                  </div>

                  <div className="mt-4 flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      View Profile
                    </Button>
                    <Button size="sm" className="flex-1">
                      <DollarSign className="mr-1 h-3 w-3" />
                      Get Rate
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
