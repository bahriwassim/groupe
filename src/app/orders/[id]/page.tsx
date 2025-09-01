

'use client'

import { orders, clients, products } from '@/lib/data';
import type { OrderStatus } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';
import { notFound, useParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Printer } from 'lucide-react';
import { format } from 'date-fns';
import Image from 'next/image';
import { useReactToPrint } from 'react-to-print';
import { useRef } from 'react';

const statusColors: Record<OrderStatus, string> = {
  Saisi: 'bg-gray-200 text-gray-800 hover:bg-gray-200',
  Validé: 'bg-blue-200 text-blue-800 hover:bg-blue-200',
  'En fabrication': 'bg-yellow-200 text-yellow-800 hover:bg-yellow-200',
  Terminé: 'bg-green-200 text-green-800 hover:bg-green-200',
  Annulé: 'bg-red-200 text-red-800 hover:bg-red-200',
};

const Invoice = ({ order, client, getProduct }: { order: any, client: any, getProduct: (id: string) => any }) => {
    const totalTTC = order.total + order.discount;
    const totalHT = totalTTC / 1.07;
    const tva = totalTTC - totalHT;

    return (
        <div className="bg-white text-black p-8">
            <div className="grid grid-cols-2 gap-8 mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-primary mb-2">Essoukri Groupe</h1>
                    <p>Votre adresse</p>
                    <p>Votre ville, code postal</p>
                    <p>Votre téléphone</p>
                </div>
                <div className="text-right">
                    <h2 className="text-3xl font-bold mb-2">FACTURE</h2>
                    <p>Facture N°: F-{order.orderNumber}</p>
                    <p>Date: {format(new Date(), 'dd/MM/yyyy')}</p>
                </div>
            </div>

            <div className="mb-8">
                <Card className="border-primary">
                    <CardHeader>
                        <CardTitle>Client</CardTitle>
                    </CardHeader>
                     {client && (
                        <CardContent className="text-sm space-y-1">
                            <p className="font-semibold text-base">{client.name}</p>
                            <p>Adresse: {client.address}</p>
                            <p>Contact: {client.contact}</p>
                            {client.taxId && <p>Matricule Fiscal: {client.taxId}</p>}
                        </CardContent>
                    )}
                </Card>
            </div>

            <Table>
                <TableHeader className="bg-primary text-primary-foreground">
                    <TableRow>
                        <TableHead className="text-white">Produit</TableHead>
                        <TableHead className="text-white text-right">Quantité</TableHead>
                        <TableHead className="text-white text-right">Prix Unitaire (TTC)</TableHead>
                        <TableHead className="text-white text-right">Total (TTC)</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {order.items.map((item: any) => {
                        const product = getProduct(item.productId);
                        return (
                            <TableRow key={item.id}>
                                <TableCell>{product.name}</TableCell>
                                <TableCell className="text-right">{item.quantity} {product.unit}</TableCell>
                                <TableCell className="text-right">{item.unitPrice.toFixed(2)} TND</TableCell>
                                <TableCell className="text-right font-medium">{item.total.toFixed(2)} TND</TableCell>
                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>

            <div className="flex justify-end mt-8">
                <div className="w-1/2 space-y-2 text-right">
                    <div className="flex justify-between"><span>Total HT</span><span>{totalHT.toFixed(2)} TND</span></div>
                    <div className="flex justify-between"><span>TVA (7%)</span><span>{tva.toFixed(2)} TND</span></div>
                    <div className="flex justify-between font-bold text-base border-t pt-2 mt-2 border-primary">
                        <span>Total TTC (Avant Remise)</span>
                        <span>{totalTTC.toFixed(2)} TND</span>
                    </div>
                     <div className="flex justify-between text-sm text-destructive"><span>Remise</span><span>- {order.discount.toFixed(2)} TND</span></div>
                     <div className="flex justify-between font-bold text-xl border-t pt-2 border-primary">
                        <span>Total Net à Payer</span>
                        <span>{order.total.toFixed(2)} TND</span>
                    </div>
                    <div className="flex justify-between text-sm"><span>Avance</span><span>- {order.advance.toFixed(2)} TND</span></div>
                    {order.secondAdvance > 0 && <div className="flex justify-between text-sm"><span>2ème Avance</span><span>- {order.secondAdvance.toFixed(2)} TND</span></div>}
                    <div className="flex justify-between font-bold text-lg mt-2 pt-2 border-t border-primary">
                        <span>Reste à Payer</span>
                        <span>{order.remaining.toFixed(2)} TND</span>
                    </div>
                </div>
            </div>
        </div>
    );
};


export default function OrderDetailsPage() {
  const params = useParams<{ id: string }>();
  const orderId = params.id;
  const order = orders.find(o => o.id === orderId);
  const componentRef = useRef(null);

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  if (!order) {
    notFound();
  }

  const client = clients.find(c => c.id === order.clientId);
  const getProduct = (productId: string) => products.find(p => p.id === productId);
  
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
       <div style={{ display: "none" }}>
            {order && client && <div ref={componentRef}><Invoice order={order} client={client} getProduct={getProduct} /></div>}
       </div>
      <div className="flex items-center justify-between space-y-2">
         <Link href="/orders">
            <Button variant="outline"><ArrowLeft className="mr-2 h-4 w-4" /> Retour aux commandes</Button>
        </Link>
        <Button onClick={handlePrint}><Printer className="mr-2 h-4 w-4" /> Imprimer la Facture</Button>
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
                                <TableHead className="w-[80px]">Image</TableHead>
                                <TableHead>Produit</TableHead>
                                <TableHead>Description</TableHead>
                                <TableHead className="text-right">Quantité</TableHead>
                                <TableHead className="text-right">Prix Unitaire</TableHead>
                                <TableHead className="text-right">Total</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {order.items.map(item => {
                                const product = getProduct(item.productId);
                                return (
                                <TableRow key={item.id}>
                                    <TableCell>
                                        {product && <Image src={product.imageUrl} alt={product.name} width={64} height={64} className="rounded-md object-cover" />}
                                    </TableCell>
                                    <TableCell>{product?.name || 'N/A'}</TableCell>
                                    <TableCell className="text-sm text-muted-foreground">{item.description}</TableCell>
                                    <TableCell className="text-right">{item.quantity} {product?.unit}</TableCell>
                                    <TableCell className="text-right">{item.unitPrice.toFixed(2)} TND</TableCell>
                                    <TableCell className="text-right font-medium">{item.total.toFixed(2)} TND</TableCell>
                                </TableRow>
                            )})}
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
                    {order.discount > 0 && (
                         <div className="text-lg text-destructive">
                            <span className="text-muted-foreground">Remise: </span>
                            <span className="font-bold">- {order.discount.toFixed(2)} TND</span>
                        </div>
                    )}
                    <div className="text-lg">
                        <span className="text-muted-foreground">Avance payée: </span>
                        <span className="font-bold">{order.advance.toFixed(2)} TND</span>
                    </div>
                     {order.secondAdvance > 0 && (
                        <div className="text-lg">
                            <span className="text-muted-foreground">2ème Avance payée: </span>
                            <span className="font-bold">{order.secondAdvance.toFixed(2)} TND</span>
                        </div>
                    )}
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

    