'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { orders, clients } from '@/lib/data';
import type { OrderStatus } from '@/lib/types';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import { format } from 'date-fns';

const statusColors: Record<OrderStatus, string> = {
  Saisi: 'bg-gray-200 text-gray-800 hover:bg-gray-200',
  Validé: 'bg-blue-200 text-blue-800 hover:bg-blue-200',
  'En fabrication': 'bg-yellow-200 text-yellow-800 hover:bg-yellow-200',
  Terminé: 'bg-green-200 text-green-800 hover:bg-green-200',
  Annulé: 'bg-red-200 text-red-800 hover:bg-red-200',
};

export default function OrderList() {
    const router = useRouter();

    const getClientName = (clientId: string) => {
        return clients.find(c => c.id === clientId)?.name || 'N/A';
    }

  return (
    <div className="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>N° BC</TableHead>
            <TableHead>Client</TableHead>
            <TableHead>Date Livraison</TableHead>
            <TableHead>Statut</TableHead>
            <TableHead className="text-right">Total (TND)</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order) => (
            <TableRow key={order.id} className="cursor-pointer" onClick={() => router.push(`/orders/${order.id}`)}>
              <TableCell className="font-medium">{order.orderNumber}</TableCell>
              <TableCell>{getClientName(order.clientId)}</TableCell>
              <TableCell>{format(order.deliveryDate, 'dd/MM/yyyy')}</TableCell>
              <TableCell>
                <Badge variant="outline" className={cn("border-transparent", statusColors[order.status])}>
                  {order.status}
                </Badge>
              </TableCell>
              <TableCell className="text-right">{order.total.toFixed(2)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
