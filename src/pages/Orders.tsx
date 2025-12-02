import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MoreVertical, Plus, ArrowUpDown } from 'lucide-react';

const orders = [
  {
    id: 'ORD-2024-001',
    customer: 'Acme Corp',
    origin: 'Dallas, TX',
    destination: 'New York, NY',
    status: 'in-progress',
    date: '2024-01-15',
    value: '$2,450',
  },
  {
    id: 'ORD-2024-002',
    customer: 'Global Industries',
    origin: 'Seattle, WA',
    destination: 'Los Angeles, CA',
    status: 'completed',
    date: '2024-01-14',
    value: '$3,200',
  },
  {
    id: 'ORD-2024-003',
    customer: 'Tech Solutions',
    origin: 'Boston, MA',
    destination: 'Chicago, IL',
    status: 'pending',
    date: '2024-01-16',
    value: '$1,850',
  },
  {
    id: 'ORD-2024-004',
    customer: 'Retail Plus',
    origin: 'Miami, FL',
    destination: 'Houston, TX',
    status: 'in-progress',
    date: '2024-01-15',
    value: '$2,100',
  },
  {
    id: 'ORD-2024-005',
    customer: 'Manufacturing Co',
    origin: 'Denver, CO',
    destination: 'Phoenix, AZ',
    status: 'pending',
    date: '2024-01-17',
    value: '$1,650',
  },
  {
    id: 'ORD-2024-006',
    customer: 'Supply Chain Inc',
    origin: 'Atlanta, GA',
    destination: 'Orlando, FL',
    status: 'completed',
    date: '2024-01-13',
    value: '$2,900',
  },
  {
    id: 'ORD-2024-007',
    customer: 'Logistics Pro',
    origin: 'Portland, OR',
    destination: 'San Francisco, CA',
    status: 'cancelled',
    date: '2024-01-12',
    value: '$1,400',
  },
  {
    id: 'ORD-2024-008',
    customer: 'Express Freight',
    origin: 'Philadelphia, PA',
    destination: 'Washington, DC',
    status: 'in-progress',
    date: '2024-01-16',
    value: '$1,200',
  },
];

const statusConfig = {
  'in-progress': { label: 'In Progress', className: 'bg-blue-100 text-blue-700 hover:bg-blue-100' },
  completed: { label: 'Completed', className: 'bg-green-100 text-green-700 hover:bg-green-100' },
  pending: { label: 'Pending', className: 'bg-yellow-100 text-yellow-700 hover:bg-yellow-100' },
  cancelled: { label: 'Cancelled', className: 'bg-red-100 text-red-700 hover:bg-red-100' },
};

export default function Orders() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<string>('');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  let filteredOrders = orders.filter(
    (order) =>
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.destination.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (sortField) {
    filteredOrders = [...filteredOrders].sort((a, b) => {
      const aValue = a[sortField as keyof typeof a];
      const bValue = b[sortField as keyof typeof b];
      
      if (sortDirection === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Order Management</h1>
          <p className="mt-1 text-sm text-gray-600">
            View and manage all freight orders
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New Order
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>All Orders</CardTitle>
            <Input
              placeholder="Search orders..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-64"
            />
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="-ml-3 h-8"
                      onClick={() => handleSort('id')}
                    >
                      Order ID
                      <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                  </TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="-ml-3 h-8"
                      onClick={() => handleSort('customer')}
                    >
                      Customer
                      <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                  </TableHead>
                  <TableHead>Origin</TableHead>
                  <TableHead>Destination</TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="-ml-3 h-8"
                      onClick={() => handleSort('date')}
                    >
                      Date
                      <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                  </TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="-ml-3 h-8"
                      onClick={() => handleSort('value')}
                    >
                      Value
                      <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                  </TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredOrders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">{order.id}</TableCell>
                    <TableCell>{order.customer}</TableCell>
                    <TableCell className="text-gray-600">{order.origin}</TableCell>
                    <TableCell className="text-gray-600">{order.destination}</TableCell>
                    <TableCell className="text-gray-600">{order.date}</TableCell>
                    <TableCell className="font-medium">{order.value}</TableCell>
                    <TableCell>
                      <Badge className={statusConfig[order.status as keyof typeof statusConfig].className}>
                        {statusConfig[order.status as keyof typeof statusConfig].label}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>View Details</DropdownMenuItem>
                          <DropdownMenuItem>Edit Order</DropdownMenuItem>
                          <DropdownMenuItem>Track Shipment</DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600">
                            Cancel Order
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
