import { orders, clients, products } from '@/lib/data';
import type { OrderStatus } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { format } from 'date-fns';

const statusColors: Record<OrderStatus, string> = {
  Saisi: 'bg-gray-200 text-gray-800 hover:bg-gray-200',
  Validé: 'bg-blue-200 text-blue-800 hover:bg-blue-200',
  'En fabrication': 'bg-yellow-200 text-yellow-800 hover:bg-yellow-200',
  Terminé: 'bg-green-200 text-green-800 hover:bg-green-200',
  Annulé: 'bg-red-200 text-red-800 hover:bg-red-200',
};


export default function OrderDetailsPage({ params }: { params: { id: string } }) {
  const order = orders.find(o => o.id === params.id);

  if (!order) {
    notFound();
  }

  const client = clients.find(c => c.id === order.clientId);
  const getProductName = (productId: string) => products.find(p => p.id === productId)?.name || 'N/A';
  
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
         <Link href="/orders">
            <Button variant="outline"><ArrowLeft className="mr-2 h-4 w-4" /> Retour aux commandes</Button>
        </Link>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2 space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle className="flex justify-between items-start">
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight">Commande {order.orderNumber}</h1>
                            <p className="text-sm text-muted-foreground mt-1">Date de commande: {format(order.orderDate, 'dd/MM/yyyy')}</p>
                        </div>
                        <Badge variant="outline" className={cn("text-base border-transparent", statusColors[order.status])}>
                            {order.status}
                        </Badge>
                    </CardTitle>
                </CardHeader>
                 <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Produit</TableHead>
                                <TableHead className="text-right">Quantité</TableHead>
                                <TableHead className="text-right">Prix Unitaire</TableHead>
                                <TableHead className="text-right">Total</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {order.items.map(item => (
                                <TableRow key={item.id}>
                                    <TableCell>{getProductName(item.productId)}</TableCell>
                                    <TableCell className="text-right">{item.quantity}</TableCell>
                                    <TableCell className="text-right">{item.unitPrice.toFixed(2)} TND</TableCell>
                                    <TableCell className="text-right font-medium">{item.total.toFixed(2)} TND</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle>Détails de Paiement</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-right">
                    <div className="text-lg">
                        <span className="text-muted-foreground">Total de la commande: </span>
                        <span className="font-bold">{order.total.toFixed(2)} TND</span>
                    </div>
                    <div className="text-lg">
                        <span className="text-muted-foreground">Avance payée: </span>
                        <span className="font-bold">{order.advance.toFixed(2)} TND</span>
                    </div>
                    <div className="text-2xl">
                        <span className="text-muted-foreground">Reste à payer: </span>
                        <span className="font-bold text-primary">{order.remaining.toFixed(2)} TND</span>
                    </div>
                </CardContent>
            </Card>

        </div>
        <div className="space-y-8">
            <Card>
                 <CardHeader>
                    <CardTitle>Client</CardTitle>
                </CardHeader>
                {client && (
                    <CardContent className="text-sm space-y-2">
                        <p className="font-semibold text-lg">{client.name}</p>
                        <p className="text-muted-foreground">{client.address}</p>
                        <p className="text-muted-foreground">Contact: {client.contact}</p>
                        {client.taxId && <p className="text-muted-foreground">Matricule Fiscal: {client.taxId}</p>}
                    </CardContent>
                )}
            </Card>
            <Card>
                 <CardHeader>
                    <CardTitle>Livraison</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                    <p className="font-semibold text-lg">Date de livraison: {format(order.deliveryDate, 'dd/MM/yyyy')}</p>
                    {client && <p className="text-sm text-muted-foreground">Adresse: {client.address}</p>}
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
