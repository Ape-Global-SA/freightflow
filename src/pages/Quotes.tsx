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
import { MoreVertical, Plus, ArrowUpDown, Sparkles, Calculator, Send } from 'lucide-react';

const quotes = [
  {
    id: 'QT-2024-001',
    customer: 'Acme Corp',
    origin: 'Dallas, TX',
    destination: 'New York, NY',
    status: 'pending',
    date: '2024-01-15',
    baseRate: '$2,450',
    aiRecommended: '$2,380',
    margin: '18%',
  },
  {
    id: 'QT-2024-002',
    customer: 'Global Industries',
    origin: 'Seattle, WA',
    destination: 'Los Angeles, CA',
    status: 'accepted',
    date: '2024-01-14',
    baseRate: '$1,850',
    aiRecommended: '$1,720',
    margin: '22%',
  },
  {
    id: 'QT-2024-003',
    customer: 'Tech Solutions',
    origin: 'Boston, MA',
    destination: 'Chicago, IL',
    status: 'draft',
    date: '2024-01-16',
    baseRate: '$1,650',
    aiRecommended: '$1,580',
    margin: '15%',
  },
  {
    id: 'QT-2024-004',
    customer: 'Retail Plus',
    origin: 'Miami, FL',
    destination: 'Houston, TX',
    status: 'sent',
    date: '2024-01-15',
    baseRate: '$2,100',
    aiRecommended: '$1,950',
    margin: '20%',
  },
  {
    id: 'QT-2024-005',
    customer: 'Manufacturing Co',
    origin: 'Denver, CO',
    destination: 'Phoenix, AZ',
    status: 'expired',
    date: '2024-01-10',
    baseRate: '$1,400',
    aiRecommended: '$1,320',
    margin: '16%',
  },
  {
    id: 'QT-2024-006',
    customer: 'Supply Chain Inc',
    origin: 'Atlanta, GA',
    destination: 'Orlando, FL',
    status: 'accepted',
    date: '2024-01-13',
    baseRate: '$980',
    aiRecommended: '$920',
    margin: '24%',
  },
  {
    id: 'QT-2024-007',
    customer: 'Logistics Pro',
    origin: 'Portland, OR',
    destination: 'San Francisco, CA',
    status: 'rejected',
    date: '2024-01-12',
    baseRate: '$1,200',
    aiRecommended: '$1,150',
    margin: '12%',
  },
  {
    id: 'QT-2024-008',
    customer: 'Express Freight',
    origin: 'Philadelphia, PA',
    destination: 'Washington, DC',
    status: 'pending',
    date: '2024-01-16',
    baseRate: '$750',
    aiRecommended: '$680',
    margin: '19%',
  },
];

const statusConfig = {
  draft: { label: 'Draft', className: 'bg-gray-100 text-gray-700 hover:bg-gray-100' },
  pending: { label: 'Pending', className: 'bg-yellow-100 text-yellow-700 hover:bg-yellow-100' },
  sent: { label: 'Sent', className: 'bg-blue-100 text-blue-700 hover:bg-blue-100' },
  accepted: { label: 'Accepted', className: 'bg-green-100 text-green-700 hover:bg-green-100' },
  rejected: { label: 'Rejected', className: 'bg-red-100 text-red-700 hover:bg-red-100' },
  expired: { label: 'Expired', className: 'bg-orange-100 text-orange-700 hover:bg-orange-100' },
};

export default function Quotes() {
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

  let filteredQuotes = quotes.filter(
    (quote) =>
      quote.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      quote.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      quote.destination.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (sortField) {
    filteredQuotes = [...filteredQuotes].sort((a, b) => {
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
          <h1 className="text-3xl font-bold text-gray-900">Freight Quotes</h1>
          <p className="mt-1 text-sm text-gray-600">
            Generate and manage AI-powered freight quotes
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Calculator className="mr-2 h-4 w-4" />
            Rate Calculator
          </Button>
          <Button>
            <Sparkles className="mr-2 h-4 w-4" />
            New AI Quote
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-gray-900">24</div>
            <p className="text-sm text-gray-600">Pending Quotes</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-green-600">68%</div>
            <p className="text-sm text-gray-600">Win Rate</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-blue-600">$45,200</div>
            <p className="text-sm text-gray-600">Quote Value (MTD)</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-purple-600">19%</div>
            <p className="text-sm text-gray-600">Avg. Margin</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>All Quotes</CardTitle>
            <Input
              placeholder="Search quotes..."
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
                      Quote ID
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
                  <TableHead>Route</TableHead>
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
                  <TableHead>Base Rate</TableHead>
                  <TableHead>
                    <div className="flex items-center gap-1">
                      <Sparkles className="h-3 w-3 text-amber-500" />
                      AI Rate
                    </div>
                  </TableHead>
                  <TableHead>Margin</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredQuotes.map((quote) => (
                  <TableRow key={quote.id}>
                    <TableCell className="font-medium">{quote.id}</TableCell>
                    <TableCell>{quote.customer}</TableCell>
                    <TableCell className="text-gray-600">
                      <div className="text-xs">
                        <div>{quote.origin}</div>
                        <div className="text-gray-400">→ {quote.destination}</div>
                      </div>
                    </TableCell>
                    <TableCell className="text-gray-600">{quote.date}</TableCell>
                    <TableCell className="font-medium">{quote.baseRate}</TableCell>
                    <TableCell className="font-medium text-blue-600">{quote.aiRecommended}</TableCell>
                    <TableCell>
                      <span className="text-green-600 font-medium">{quote.margin}</span>
                    </TableCell>
                    <TableCell>
                      <Badge className={statusConfig[quote.status as keyof typeof statusConfig].className}>
                        {statusConfig[quote.status as keyof typeof statusConfig].label}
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
                          <DropdownMenuItem>Edit Quote</DropdownMenuItem>
                          <DropdownMenuItem>
                            <Send className="mr-2 h-4 w-4" />
                            Send to Customer
                          </DropdownMenuItem>
                          <DropdownMenuItem>Convert to Dispatch</DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600">
                            Delete Quote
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
