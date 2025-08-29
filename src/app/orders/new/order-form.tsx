'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useFieldArray, useForm } from 'react-hook-form';
import * as z from 'zod';
import {
  Form,
  FormControl,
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
import { CalendarIcon, PlusCircle, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { clients, products } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';

const orderItemSchema = z.object({
  productId: z.string().min(1, 'Produit requis'),
  quantity: z.number().min(1, 'Quantité doit être au moins 1'),
  unitPrice: z.number(),
  total: z.number(),
});

const formSchema = z.object({
  clientId: z.string().min(1, 'Client requis'),
  deliveryDate: z.date({ required_error: 'Date de livraison requise' }),
  items: z.array(orderItemSchema).min(1, 'Au moins un article est requis'),
  advance: z.number().min(0).optional(),
});

type OrderFormValues = z.infer<typeof formSchema>;

export default function OrderForm() {
    const { toast } = useToast();
  const form = useForm<OrderFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      items: [],
      advance: 0,
    },
  });

  const { fields, append, remove, update } = useFieldArray({
    control: form.control,
    name: 'items',
  });

  const watchItems = form.watch('items');
  const watchAdvance = form.watch('advance');

  const total = watchItems.reduce((sum, item) => sum + item.total, 0);
  const remaining = total - (watchAdvance || 0);

  function onSubmit(data: OrderFormValues) {
    toast({
        title: "Commande créée",
        description: `Le bon de commande pour ${clients.find(c => c.id === data.clientId)?.name} a été enregistré.`,
    })
    console.log(data);
    form.reset();
  }

  const addProduct = () => {
    const defaultProduct = products[0];
    append({
      productId: defaultProduct.id,
      quantity: 1,
      unitPrice: defaultProduct.price,
      total: defaultProduct.price,
    });
  };

  const handleProductChange = (index: number, productId: string) => {
    const product = products.find((p) => p.id === productId);
    if (product) {
      const quantity = form.getValues(`items.${index}.quantity`);
      update(index, {
        ...form.getValues(`items.${index}`),
        productId: product.id,
        unitPrice: product.price,
        total: product.price * quantity,
      });
    }
  };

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
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Détails de la Commande</CardTitle>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 gap-8">
            <FormField
              control={form.control}
              name="clientId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Client</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionnez un client" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {clients.map((client) => (
                        <SelectItem key={client.id} value={client.id}>
                          {client.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="deliveryDate"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Date de Livraison</FormLabel>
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
                            format(field.value, 'PPP')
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
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Articles</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {fields.map((field, index) => (
                <div key={field.id} className="flex gap-4 items-end p-4 border rounded-lg">
                  <div className="flex-1">
                    <FormLabel>Article</FormLabel>
                    <Select onValueChange={(value) => handleProductChange(index, value)} defaultValue={field.productId}>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionnez un article" />
                      </SelectTrigger>
                      <SelectContent>
                        {products.map((product) => (
                          <SelectItem key={product.id} value={product.id}>
                            {product.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="w-24">
                    <FormLabel>Quantité</FormLabel>
                    <Input
                      type="number"
                      min="1"
                      {...form.register(`items.${index}.quantity`, { valueAsNumber: true })}
                      onChange={(e) => handleQuantityChange(index, parseInt(e.target.value) || 1)}
                    />
                  </div>
                  <div className="w-32 text-right">
                    <p className="text-sm text-muted-foreground">PU</p>
                    <p>{field.unitPrice.toFixed(2)} TND</p>
                  </div>
                  <div className="w-32 text-right">
                    <p className="text-sm text-muted-foreground">Montant</p>
                    <p className="font-semibold">{field.total.toFixed(2)} TND</p>
                  </div>
                  <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              ))}
            </div>
            <Button type="button" variant="outline" size="sm" className="mt-4" onClick={addProduct}>
              <PlusCircle className="mr-2 h-4 w-4" /> Ajouter un article
            </Button>
            {form.formState.errors.items && <FormMessage className="mt-2">{form.formState.errors.items.message}</FormMessage>}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Paiement</CardTitle>
          </CardHeader>
          <CardContent>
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
          </CardContent>
          <CardFooter className="flex flex-col items-end gap-2 text-right">
            <div className="text-lg">
                <span className="text-muted-foreground">Total: </span>
                <span className="font-bold">{total.toFixed(2)} TND</span>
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
