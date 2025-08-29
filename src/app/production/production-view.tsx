'use client';

import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { orders, clients, products } from '@/lib/data';
import { isToday } from 'date-fns';
import { Sheet } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

interface ConsolidatedItem {
    name: string;
    quantity: number;
}

export default function ProductionView() {
  const [selectedOrders, setSelectedOrders] = useState<string[]>([]);

  const getClientName = (clientId: string) => clients.find(c => c.id === clientId)?.name || 'Inconnu';
  const getProductName = (productId: string) => products.find(p => p.id === productId)?.name || 'Inconnu';

  const todaysOrders = useMemo(() => {
    return orders.filter(order => isToday(order.deliveryDate) && order.status !== 'Saisi' && order.status !== 'Annulé');
  }, []);

  const consolidatedItems = useMemo((): ConsolidatedItem[] => {
    if (selectedOrders.length === 0) return [];

    const itemMap = new Map<string, number>();
    const selected = orders.filter(o => selectedOrders.includes(o.id));

    for (const order of selected) {
        for (const item of order.items) {
            const productName = getProductName(item.productId);
            const currentQuantity = itemMap.get(productName) || 0;
            itemMap.set(productName, currentQuantity + item.quantity);
        }
    }

    return Array.from(itemMap.entries()).map(([name, quantity]) => ({ name, quantity })).sort((a,b) => a.name.localeCompare(b.name));
  }, [selectedOrders, getProductName]);

  const handleToggleAll = (checked: boolean) => {
    if (checked) {
      setSelectedOrders(todaysOrders.map(o => o.id));
    } else {
      setSelectedOrders([]);
    }
  };

  const handleToggleOrder = (orderId: string, checked: boolean) => {
    if (checked) {
      setSelectedOrders(prev => [...prev, orderId]);
    } else {
      setSelectedOrders(prev => prev.filter(id => id !== orderId));
    }
  };
  
  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div>
        <Card>
          <CardHeader>
            <CardTitle>Commandes du Jour</CardTitle>
            <CardDescription>Sélectionnez les commandes à inclure dans l'ordre de fabrication.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-2 border-b pb-4">
              <Checkbox
                id="select-all"
                onCheckedChange={(checked) => handleToggleAll(Boolean(checked))}
                checked={selectedOrders.length === todaysOrders.length && todaysOrders.length > 0}
                disabled={todaysOrders.length === 0}
              />
              <Label htmlFor="select-all" className="text-sm font-medium">
                Tout sélectionner
              </Label>
            </div>
            <div className="max-h-[350px] overflow-y-auto pr-2">
                {todaysOrders.length > 0 ? (
                    todaysOrders.map(order => (
                    <div key={order.id} className="flex items-center space-x-3 py-2">
                      <Checkbox
                        id={order.id}
                        onCheckedChange={(checked) => handleToggleOrder(order.id, Boolean(checked))}
                        checked={selectedOrders.includes(order.id)}
                      />
                      <Label htmlFor={order.id} className="w-full cursor-pointer">
                        <div className="flex justify-between items-center">
                            <span className="font-semibold">{order.orderNumber}</span>
                            <span className="text-muted-foreground text-sm">{getClientName(order.clientId)}</span>
                        </div>
                      </Label>
                    </div>
                  ))
                ) : (
                    <p className="text-muted-foreground text-center py-4">Aucune commande à produire aujourd'hui.</p>
                )}
            </div>
          </CardContent>
        </Card>
      </div>
      <div>
        <Card>
          <CardHeader>
            <CardTitle>Ordre de Fabrication consolidé</CardTitle>
            <CardDescription>Liste de tous les articles à produire pour les commandes sélectionnées.</CardDescription>
          </CardHeader>
          <CardContent className="min-h-[300px]">
            {selectedOrders.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Produit</TableHead>
                    <TableHead className="text-right">Quantité à produire</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {consolidatedItems.map(item => (
                    <TableRow key={item.name}>
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell className="text-right font-bold text-lg text-primary">{item.quantity}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
                <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                    <Sheet className="h-8 w-8 mb-4" />
                    <p>Le planning de fabrication s'affichera ici.</p>
                    <p className="text-xs">Sélectionnez des commandes pour commencer.</p>
                </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
