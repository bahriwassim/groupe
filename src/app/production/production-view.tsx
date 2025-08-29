'use client';

import { useState, useMemo } from 'react';
import { generateProductionSchedule } from '@/ai/flows/generate-production-schedule';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { orders, clients, products } from '@/lib/data';
import { isToday } from 'date-fns';
import { Bot, Loader2 } from 'lucide-react';
import type { GenerateProductionScheduleInput } from '@/ai/flows/generate-production-schedule';

export default function ProductionView() {
  const { toast } = useToast();
  const [selectedOrders, setSelectedOrders] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [schedule, setSchedule] = useState<string | null>(null);

  const todaysOrders = useMemo(() => {
    return orders.filter(order => isToday(order.deliveryDate) && order.status !== 'Saisi' && order.status !== 'Annulé');
  }, []);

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

  const handleGenerateSchedule = async () => {
    if (selectedOrders.length === 0) {
      toast({
        variant: 'destructive',
        title: 'Aucune commande sélectionnée',
        description: 'Veuillez sélectionner au moins une commande pour générer le planning.',
      });
      return;
    }

    setIsLoading(true);
    setSchedule(null);

    const ordersForAI = orders
        .filter(o => selectedOrders.includes(o.id))
        .map(order => ({
            orderId: order.orderNumber,
            clientId: getClientName(order.clientId),
            dateLivraison: order.deliveryDate.toISOString(),
            items: order.items.map(item => ({
                articleId: getProductName(item.productId),
                qte: item.quantity,
            }))
        }));

    const input: GenerateProductionScheduleInput = { orders: ordersForAI };

    try {
      const result = await generateProductionSchedule(input);
      setSchedule(result.schedule);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Erreur de génération',
        description: 'Impossible de générer le planning. Veuillez réessayer.',
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const getClientName = (clientId: string) => clients.find(c => c.id === clientId)?.name || 'Inconnu';
  const getProductName = (productId: string) => products.find(p => p.id === productId)?.name || 'Inconnu';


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
              />
              <Label htmlFor="select-all" className="text-sm font-medium">
                Tout sélectionner
              </Label>
            </div>
            {todaysOrders.length > 0 ? (
                todaysOrders.map(order => (
                <div key={order.id} className="flex items-center space-x-3">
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
          </CardContent>
        </Card>
        <Button onClick={handleGenerateSchedule} disabled={isLoading || selectedOrders.length === 0} className="mt-4 w-full">
          {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Bot className="mr-2 h-4 w-4" />}
          Générer l'Ordre de Fabrication
        </Button>
      </div>
      <div>
        <Card>
          <CardHeader>
            <CardTitle>Ordre de Fabrication consolidé</CardTitle>
            <CardDescription>Planning de production généré par l'IA.</CardDescription>
          </CardHeader>
          <CardContent className="min-h-[300px]">
            {isLoading && (
              <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                <Loader2 className="h-8 w-8 animate-spin mb-4" />
                <p>Génération en cours...</p>
              </div>
            )}
            {schedule && (
              <pre className="whitespace-pre-wrap font-body text-sm bg-muted p-4 rounded-md">
                {schedule}
              </pre>
            )}
            {!isLoading && !schedule && (
                <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                    <Bot className="h-8 w-8 mb-4" />
                    <p>Le planning généré s'affichera ici.</p>
                </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
