import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Plus, Mail, Phone, MapPin } from 'lucide-react';
import { useState } from 'react';

const customers = [
  {
    id: 1,
    name: 'Acme Corp',
    email: 'contact@acmecorp.com',
    phone: '+1 (555) 123-4567',
    location: 'Dallas, TX',
    activeOrders: 5,
    totalOrders: 48,
    status: 'active',
  },
  {
    id: 2,
    name: 'Global Industries',
    email: 'info@globalind.com',
    phone: '+1 (555) 234-5678',
    location: 'Seattle, WA',
    activeOrders: 3,
    totalOrders: 62,
    status: 'active',
  },
  {
    id: 3,
    name: 'Tech Solutions',
    email: 'hello@techsol.com',
    phone: '+1 (555) 345-6789',
    location: 'Boston, MA',
    activeOrders: 2,
    totalOrders: 35,
    status: 'active',
  },
  {
    id: 4,
    name: 'Retail Plus',
    email: 'support@retailplus.com',
    phone: '+1 (555) 456-7890',
    location: 'Miami, FL',
    activeOrders: 0,
    totalOrders: 28,
    status: 'inactive',
  },
  {
    id: 5,
    name: 'Manufacturing Co',
    email: 'orders@mfgco.com',
    phone: '+1 (555) 567-8901',
    location: 'Denver, CO',
    activeOrders: 4,
    totalOrders: 51,
    status: 'active',
  },
  {
    id: 6,
    name: 'Supply Chain Inc',
    email: 'contact@supplychain.com',
    phone: '+1 (555) 678-9012',
    location: 'Atlanta, GA',
    activeOrders: 6,
    totalOrders: 73,
    status: 'active',
  },
];

export default function Customers() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Customers</h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage your customer relationships and view order history
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Customer
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>All Customers</CardTitle>
            <Input
              placeholder="Search customers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-64"
            />
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCustomers.map((customer) => (
              <Card key={customer.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-12 w-12">
                        <AvatarFallback className="bg-blue-100 text-blue-700 font-semibold">
                          {customer.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-semibold text-gray-900">{customer.name}</h3>
                        <Badge
                          className={
                            customer.status === 'active'
                              ? 'bg-green-100 text-green-700 hover:bg-green-100'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-100'
                          }
                        >
                          {customer.status}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Mail className="h-4 w-4" />
                      <span className="truncate">{customer.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Phone className="h-4 w-4" />
                      <span>{customer.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin className="h-4 w-4" />
                      <span>{customer.location}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div>
                      <p className="text-xs text-gray-500">Active Orders</p>
                      <p className="text-lg font-semibold text-gray-900">{customer.activeOrders}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Total Orders</p>
                      <p className="text-lg font-semibold text-gray-900">{customer.totalOrders}</p>
                    </div>
                  </div>

                  <div className="mt-4 flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      View Details
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      View Orders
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
