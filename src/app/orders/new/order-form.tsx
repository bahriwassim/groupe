
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useFieldArray, useForm } from 'react-hook-form';
import * as z from 'zod';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { CalendarIcon, PlusCircle, Trash2, Clock, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { products, orders, clients } from '@/lib/data';
import type { Product } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '@/components/ui/textarea';
import Image from 'next/image';
import { Checkbox } from '@/components/ui/checkbox';
import React from 'react';
import { useRouter } from 'next/navigation';
import ProductCatalog from '@/app/products/product-catalog';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';

const orderItemSchema = z.object({
  productId: z.string().min(1, 'Produit requis'),
  quantity: z.number().min(1, 'Quantité doit être au moins 1'),
  unitPrice: z.number(),
  total: z.number(),
  description: z.string().optional(),
});

const formSchema = z.object({
  clientName: z.string().min(1, 'Le nom du client est requis'),
  clientPhone: z.string().optional(),
  clientTaxId: z.string().optional(),
  clientAddress: z.string().optional(),
  deliveryDate: z.date({ required_error: 'Date de livraison requise' }),
  deliveryTime: z.string().optional(),
  deliveryLocation: z.string().optional(),
  items: z.array(orderItemSchema).min(1, 'Au moins un article est requis'),
  hasDiscount: z.boolean().default(false),
  discount: z.number().min(0).optional(),
  advance: z.number().min(0).optional(),
  hasSecondAdvance: z.boolean().default(false),
  secondAdvance: z.number().min(0).optional(),
});

type OrderFormValues = z.infer<typeof formSchema>;

const ProductSelectionModal = ({ onSelectProduct, onOpenChange }: { onSelectProduct: (product: Product) => void, onOpenChange: (open: boolean) => void }) => {
    const [searchTerm, setSearchTerm] = React.useState('');
    const filteredProducts = React.useMemo(() => 
        products.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.id.toLowerCase().includes(searchTerm.toLowerCase())),
        [searchTerm]
    );

    return (
        <DialogContent className="max-w-3xl">
            <DialogHeader>
                <DialogTitle>Sélectionner un produit</DialogTitle>
                <DialogDescription>
                    <Input 
                        placeholder="Rechercher par nom ou ID (ex: GT-15)..." 
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        className="mt-4"
                    />
                </DialogDescription>
            </DialogHeader>
            <div className="max-h-[60vh] overflow-y-auto p-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredProducts.map(product => (
                        <Card key={product.id} className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => { onSelectProduct(product); onOpenChange(false); }}>
                            <CardHeader className="p-0">
                                <Image src={product.imageUrl} alt={product.name} width={200} height={150} className="w-full h-32 object-cover rounded-t-lg" data-ai-hint={product['data-ai-hint']} />
                            </CardHeader>
                            <CardContent className="p-3">
                                <p className="font-semibold text-sm">{product.name}</p>
                                <p className="text-xs text-muted-foreground">{product.description}</p>
                            </CardContent>
                             <CardFooter className="p-3 flex justify-between items-center text-xs">
                                <Badge variant="secondary">{product.category}</Badge>
                                <span className="font-bold">{product.price.toFixed(2)} TND / {product.unit}</span>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </DialogContent>
    )
}

export default function OrderForm() {
    const { toast } = useToast();
    const router = useRouter();
    const [isProductModalOpen, setProductModalOpen] = React.useState(false);

  const form = useForm<OrderFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      items: [],
      advance: 0,
      secondAdvance: 0,
      discount: 0,
      deliveryTime: '12:00',
      hasDiscount: false,
      hasSecondAdvance: false,
    },
  });

  const { fields, append, remove, update } = useFieldArray({
    control: form.control,
    name: 'items',
  });

  const watchItems = form.watch('items');
  const watchAdvance = form.watch('advance');
  const watchSecondAdvance = form.watch('secondAdvance');
  const watchDiscount = form.watch('discount');
  const watchHasDiscount = form.watch('hasDiscount');
  const watchHasSecondAdvance = form.watch('hasSecondAdvance');

  const subtotal = watchItems.reduce((sum, item) => sum + item.total, 0);
  const total = subtotal - (watchHasDiscount ? (watchDiscount || 0) : 0);
  const remaining = total - (watchAdvance || 0) - (watchHasSecondAdvance ? (watchSecondAdvance || 0) : 0);

  function onSubmit(data: OrderFormValues) {
    const newOrderNumber = `BC-2024-${(orders.length + 1).toString().padStart(3, '0')}`;
    const newClientId = `cli-${(clients.length + 1).toString().padStart(3, '0')}`;

    const newClient = {
        id: newClientId,
        name: data.clientName,
        taxId: data.clientTaxId || '',
        contact: data.clientPhone || '',
        address: data.clientAddress || '',
    };
    clients.push(newClient);

    const newOrder = {
        id: `ord-${(orders.length + 1).toString().padStart(3, '0')}`,
        orderNumber: newOrderNumber,
        clientId: newClientId,
        orderDate: new Date(),
        deliveryDate: data.deliveryDate,
        status: 'Saisi' as const,
        items: data.items.map((item, index) => ({
            id: `item-${Date.now()}-${index}`,
            ...item
        })),
        total: total,
        discount: data.hasDiscount ? (data.discount || 0) : 0,
        advance: data.advance || 0,
        secondAdvance: data.hasSecondAdvance ? (data.secondAdvance || 0) : 0,
        remaining: remaining,
    }
    orders.unshift(newOrder);

    toast({
        title: "Commande créée",
        description: `Le bon de commande ${newOrderNumber} pour ${data.clientName} a été enregistré.`,
    })
    
    form.reset();
    router.push(`/orders/${newOrder.id}`);
  }

  const addProduct = (product: Product) => {
    append({
      productId: product.id,
      quantity: 1,
      unitPrice: product.price,
      total: product.price,
      description: '',
    });
  };
  
  const getProduct = (productId: string) => products.find((p) => p.id === productId);

  const handleQuantityChange = (index: number, quantity: number) => {
    const unitPrice = form.getValues(`items.${index}.unitPrice`);
    update(index, {
      ...form.getValues(`items.${index}`),
      quantity: quantity,
      total: unitPrice * quantity,
    });
  };

  return (
    <Form {...form}>
       <Dialog open={isProductModalOpen} onOpenChange={setProductModalOpen}>
            <ProductSelectionModal onSelectProduct={addProduct} onOpenChange={setProductModalOpen} />
       </Dialog>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Informations Client</CardTitle>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 gap-8">
            <FormField
              control={form.control}
              name="clientName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Client</FormLabel>
                  <FormControl>
                    <Input placeholder="Nom du client" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="clientPhone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Téléphone</FormLabel>
                  <FormControl>
                    <Input placeholder="Numéro de téléphone" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="clientTaxId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>M.F (Matricule Fiscal)</FormLabel>
                  <FormControl>
                    <Input placeholder="Matricule fiscal" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="clientAddress"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Adresse</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Adresse du client" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle>Détails de Livraison</CardTitle>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-8">
                 <FormField
                  control={form.control}
                  name="deliveryDate"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>Date de Livraison (Jour)</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant={'outline'}
                              className={cn(
                                'w-full pl-3 text-left font-normal',
                                !field.value && 'text-muted-foreground'
                              )}
                            >
                              {field.value ? (
                                format(field.value, 'dd/MM/yyyy')
                              ) : (
                                <span>Choisissez une date</span>
                              )}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) => date < new Date()}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                    control={form.control}
                    name="deliveryTime"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Heure de Livraison</FormLabel>
                            <FormControl>
                                <div className="relative">
                                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Input type="time" className="pl-10" {...field} />
                                </div>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="deliveryLocation"
                    render={({ field }) => (
                        <FormItem className="md:col-span-2">
                        <FormLabel>Lieu de Livraison</FormLabel>
                        <FormControl>
                            <Textarea placeholder="Lieu de livraison (si différent de l'adresse du client)" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
            </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Articles</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {fields.map((field, index) => {
                const product = getProduct(field.productId);
                return (
                <div key={field.id} className="flex flex-col gap-4 p-4 border rounded-lg">
                    <div className="flex gap-4 items-start">
                        {product && <Image src={product.imageUrl} alt={product.name} width={80} height={80} className="rounded-md object-cover" />}
                        <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                            <div className="col-span-2">
                                <FormLabel>Désignation</FormLabel>
                                <p className="font-semibold">{product?.name}</p>
                                <p className="text-xs text-muted-foreground">{product?.category}</p>
                            </div>
                             <div className="flex items-end gap-2">
                                <div className="flex-grow">
                                    <FormLabel>Quantité</FormLabel>
                                    <Input
                                    type="number"
                                    min="1"
                                    step="any"
                                    {...form.register(`items.${index}.quantity`, { valueAsNumber: true,
                                        onChange: (e) => handleQuantityChange(index, parseFloat(e.target.value) || 1)
                                     })}
                                    />
                                </div>
                                {product && <span className="text-sm pb-2">({product.unit})</span>}
                            </div>
                            <div className="text-right">
                                <p className="text-sm text-muted-foreground">PU</p>
                                <p>{field.unitPrice.toFixed(2)} TND</p>
                            </div>
                            <div className="text-right">
                                <p className="text-sm text-muted-foreground">Montant</p>
                                <p className="font-semibold">{field.total.toFixed(2)} TND</p>
                            </div>
                        </div>
                        <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)}>
                            <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                    </div>
                    <div>
                        <FormField
                            control={form.control}
                            name={`items.${index}.description`}
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Description (optionnel)</FormLabel>
                                <FormControl>
                                    <Textarea placeholder="Ajouter une note ou une personnalisation pour cet article..." {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                            />
                    </div>
                </div>
              )})}
            </div>
            <Button type="button" variant="outline" size="sm" className="mt-4" onClick={() => setProductModalOpen(true)}>
              <Search className="mr-2 h-4 w-4" /> Parcourir les produits
            </Button>
            {form.formState.errors.items && <FormMessage className="mt-2">{form.formState.errors.items._errors?.[0]}</FormMessage>}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Paiement</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
             <FormField
                control={form.control}
                name="advance"
                render={({ field }) => (
                  <FormItem className="max-w-xs">
                    <FormLabel>Avance (TND)</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} onChange={e => field.onChange(parseFloat(e.target.value) || 0)}/>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            <FormField
              control={form.control}
              name="hasDiscount"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center space-x-3 space-y-0">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                  <FormLabel className="font-normal">
                    Appliquer une remise
                  </FormLabel>
                </FormItem>
              )}
            />
            {watchHasDiscount && (
                <FormField
                    control={form.control}
                    name="discount"
                    render={({ field }) => (
                    <FormItem className="max-w-xs">
                        <FormLabel>Montant de la remise (TND)</FormLabel>
                        <FormControl>
                        <Input type="number" {...field} onChange={e => field.onChange(parseFloat(e.target.value) || 0)}/>
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
            )}
             <FormField
              control={form.control}
              name="hasSecondAdvance"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center space-x-3 space-y-0">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                  <FormLabel className="font-normal">
                    Ajouter une deuxième avance
                  </FormLabel>
                </FormItem>
              )}
            />
             {watchHasSecondAdvance && (
                <FormField
                    control={form.control}
                    name="secondAdvance"
                    render={({ field }) => (
                    <FormItem className="max-w-xs">
                        <FormLabel>Montant de la 2ème avance (TND)</FormLabel>
                        <FormControl>
                        <Input type="number" {...field} onChange={e => field.onChange(parseFloat(e.target.value) || 0)}/>
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
            )}
          </CardContent>
          <CardFooter className="flex flex-col items-end gap-2 text-right">
            <div className="text-lg">
                <span className="text-muted-foreground">Sous-total: </span>
                <span className="font-bold">{subtotal.toFixed(2)} TND</span>
            </div>
             {watchHasDiscount && watchDiscount > 0 && (
                <div className="text-lg text-destructive">
                    <span className="text-muted-foreground">Remise: </span>
                    <span className="font-bold">- {watchDiscount.toFixed(2)} TND</span>
                </div>
             )}
             <div className="text-xl border-t pt-2 w-full">
                <span className="text-muted-foreground">Total: </span>
                <span className="font-bold text-primary">{total.toFixed(2)} TND</span>
            </div>
            <div className="text-xl">
                <span className="text-muted-foreground">Reste à payer: </span>
                <span className="font-bold text-primary">{remaining.toFixed(2)} TND</span>
            </div>
          </CardFooter>
        </Card>

        <div className="flex justify-end">
            <Button type="submit">Enregistrer le Bon de Commande</Button>
        </div>
      </form>
    </Form>
  );
}
