'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { orders, clients, orderStatuses, products } from '@/lib/data';
import type { OrderStatus } from '@/lib/types';
import { cn } from '@/lib/utils';
import { isSameDay, format } from 'date-fns';

const statusColors: Record<OrderStatus, string> = {
  Saisi: 'bg-gray-200 text-gray-800 hover:bg-gray-200',
  Validé: 'bg-blue-200 text-blue-800 hover:bg-blue-200',
  'En fabrication': 'bg-yellow-200 text-yellow-800 hover:bg-yellow-200',
  Terminé: 'bg-green-200 text-green-800 hover:bg-green-200',
  Annulé: 'bg-red-200 text-red-800 hover:bg-red-200',
};

export default function CalendarView() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [filterStatus, setFilterStatus] = useState<OrderStatus | 'all'>('all');
  const [filterClient, setFilterClient] = useState<string | 'all'>('all');

  const filteredOrders = useMemo(() => {
    if (!date) return [];
    return orders.filter(order => {
      const sameDay = isSameDay(order.deliveryDate, date);
      const statusMatch = filterStatus === 'all' || order.status === filterStatus;
      const clientMatch = filterClient === 'all' || order.clientId === filterClient;
      return sameDay && statusMatch && clientMatch;
    });
  }, [date, filterStatus, filterClient]);
  
  const getClientName = (clientId: string) => {
    return clients.find(c => c.id === clientId)?.name || 'N/A';
  }

  return (
    <div className="grid md:grid-cols-3 gap-8">
      <div className="md:col-span-1">
        <Card>
            <CardContent className="p-2">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  className="rounded-md"
                />
            </CardContent>
        </Card>
      </div>
      <div className="md:col-span-2 space-y-4">
        <Card>
          <CardContent className="p-4 flex flex-col md:flex-row gap-4">
            <Select value={filterStatus} onValueChange={(v: OrderStatus | 'all') => setFilterStatus(v)}>
              <SelectTrigger>
                <SelectValue placeholder="Filtrer par statut" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les statuts</SelectItem>
                {orderStatuses.map(status => (
                  <SelectItem key={status} value={status}>{status}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterClient} onValueChange={(v) => setFilterClient(v)}>
              <SelectTrigger>
                <SelectValue placeholder="Filtrer par client" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les clients</SelectItem>
                {clients.map(client => (
                  <SelectItem key={client.id} value={client.id}>{client.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>
        
        <div className="space-y-4">
          <h2 className="text-xl font-bold font-headline">
            Commandes pour le {date ? format(date, 'dd/MM/yyyy') : '...'}
          </h2>
          {filteredOrders.length > 0 ? (
            filteredOrders.map(order => (
              <Card key={order.id} className="overflow-hidden">
                <CardHeader>
                  <CardTitle className="flex justify-between items-center">
                    <span>{order.orderNumber}</span>
                     <Badge variant="outline" className={cn("border-transparent", statusColors[order.status])}>
                        {order.status}
                     </Badge>
                  </CardTitle>
                  <CardDescription>{getClientName(order.clientId)}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm text-muted-foreground">
                    {order.items.map(item => (
                        <li key={item.id} className="flex justify-between">
                            <span>{products.find(p => p.id === item.productId)?.name}</span>
                            <span>x {item.quantity}</span>
                        </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="flex justify-end">
                    <span className="text-lg font-bold">Total: {order.total.toFixed(2)} TND</span>
                </CardFooter>
              </Card>
            ))
          ) : (
            <div className="text-center text-muted-foreground py-10 border rounded-lg">
                Aucune commande prévue pour cette date.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
