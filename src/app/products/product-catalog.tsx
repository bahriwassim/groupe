
'use client';

import { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { products, productCategories } from '@/lib/data';
import type { Product, ProductCategory } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useRole } from '@/hooks/use-role';
import { Edit, PlusCircle } from 'lucide-react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

const productSchema = z.object({
  id: z.string().min(1, 'ID est requis'),
  name: z.string().min(1, 'Nom est requis'),
  category: z.custom<ProductCategory>(),
  price: z.number().min(0, 'Prix doit être positif'),
  unit: z.enum(['pièce', 'kg']),
  imageUrl: z.string().url('URL invalide'),
  description: z.string().min(1, 'Description est requise'),
});

type ProductFormValues = z.infer<typeof productSchema>;

const ProductForm = ({ product, onSave, onCancel }: { product?: Product | null; onSave: (data: Product) => void; onCancel: () => void }) => {
  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: product || {
      id: '',
      name: '',
      category: 'Salé',
      price: 0,
      unit: 'pièce',
      imageUrl: 'https://picsum.photos/400/300',
      description: '',
    },
  });
  
  const { toast } = useToast();

  useEffect(() => {
    form.reset(product || {
      id: '',
      name: '',
      category: 'Salé',
      price: 0,
      unit: 'pièce',
      imageUrl: 'https://picsum.photos/400/300',
      description: '',
    });
  }, [product, form]);

  const handleSubmit = (data: ProductFormValues) => {
    const isNew = !product;
    const productExists = products.some(p => p.id === data.id);

    if(isNew && productExists) {
        form.setError('id', { message: 'Cet ID de produit existe déjà.' });
        return;
    }
    
    onSave({ ...data, 'data-ai-hint': data.name.toLowerCase().split(' ').slice(0, 2).join(' ') });
    toast({
        title: `Produit ${isNew ? 'créé' : 'mis à jour'}`,
        description: `Le produit "${data.name}" a été sauvegardé.`,
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
        <DialogHeader>
          <DialogTitle>{product ? 'Modifier le produit' : 'Ajouter un nouveau produit'}</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
            <FormField
              control={form.control}
              name="id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>ID du produit</FormLabel>
                  <FormControl>
                    <Input placeholder="ex: sale-001" {...field} disabled={!!product} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nom du produit</FormLabel>
                  <FormControl>
                    <Input placeholder="ex: Pizza" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Famille</FormLabel>
                   <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionnez une famille" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {productCategories.map(category => (
                        <SelectItem key={category} value={category}>{category}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
                 <FormField
                  control={form.control}
                  name="price"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Prix (TND)</FormLabel>
                      <FormControl>
                        <Input type="number" step="0.1" {...field} onChange={e => field.onChange(parseFloat(e.target.value) || 0)} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="unit"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Unité</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Unité" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="pièce">Pièce</SelectItem>
                          <SelectItem value="kg">Kg</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
            </div>
             <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Description du produit" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="imageUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>URL de l'image</FormLabel>
                  <FormControl>
                    <Input placeholder="https://..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
        </div>
        <DialogFooter>
          <Button type="button" variant="secondary" onClick={onCancel}>Annuler</Button>
          <Button type="submit">Enregistrer</Button>
        </DialogFooter>
      </form>
    </Form>
  );
};


export default function ProductCatalog() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'all'>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isProductModalOpen, setProductModalOpen] = useState(false);
  const [productToEdit, setProductToEdit] = useState<Product | null>(null);
  const { role } = useRole();

  const handleSaveProduct = (productData: Product) => {
    const index = products.findIndex(p => p.id === productData.id);
    if (index !== -1) {
      products[index] = productData;
    } else {
      products.unshift(productData);
    }
    setProductModalOpen(false);
    setProductToEdit(null);
    setSelectedProduct(null); // Close details modal if open
  };

  const handleOpenEditModal = (product: Product) => {
      setSelectedProduct(null); // Close details modal first
      setProductToEdit(product);
      setProductModalOpen(true);
  }

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div>
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <Input
          placeholder="Rechercher un produit..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-sm"
        />
        <Select
          value={selectedCategory}
          onValueChange={(value: ProductCategory | 'all') => setSelectedCategory(value)}
        >
          <SelectTrigger className="w-full md:w-[200px]">
            <SelectValue placeholder="Toutes les familles" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Toutes les familles</SelectItem>
            {productCategories.map((category) => (
              <SelectItem key={category} value={category}>
                {category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {role === 'Admin' && (
            <Button onClick={() => { setProductToEdit(null); setProductModalOpen(true); }} className="ml-auto">
                <PlusCircle className="mr-2 h-4 w-4" /> Ajouter un produit
            </Button>
        )}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredProducts.map((product) => (
          <div key={product.id} onClick={() => setSelectedProduct(product)} className="cursor-pointer">
            <Card className="overflow-hidden flex flex-col h-full hover:shadow-lg transition-shadow">
              <CardHeader className="p-0 relative">
                <Badge variant="secondary" className="absolute top-2 right-2 z-10">
                  {product.unit === 'kg' ? 'Par Kg' : 'Par Pièce'}
                </Badge>
                <Image
                  src={product.imageUrl}
                  alt={product.name}
                  width={400}
                  height={300}
                  className="w-full h-48 object-cover"
                  data-ai-hint={product['data-ai-hint']}
                />
              </CardHeader>
              <CardContent className="p-4 flex-grow">
                <CardTitle className="text-lg font-headline mb-1">{product.name}</CardTitle>
                <CardDescription className="text-sm line-clamp-2">{product.description}</CardDescription>
              </CardContent>
              <CardFooter className="p-4 flex justify-between items-center">
                <div className="text-sm font-semibold bg-secondary text-secondary-foreground rounded-full px-3 py-1">
                  {product.category}
                </div>
                <div className="text-lg font-bold text-primary">
                  {product.price.toFixed(2)} TND
                </div>
              </CardFooter>
            </Card>
          </div>
        ))}
        {filteredProducts.length === 0 && (
          <div className="col-span-full text-center text-muted-foreground py-10">
            Aucun produit ne correspond à votre recherche.
          </div>
        )}
      </div>
      
      {/* Details Modal */}
      <Dialog open={!!selectedProduct} onOpenChange={(isOpen) => !isOpen && setSelectedProduct(null)}>
        {selectedProduct && (
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-2xl font-headline">{selectedProduct.name}</DialogTitle>
               <div className="flex justify-between items-center pt-2">
                <Badge variant="outline">{selectedProduct.category}</Badge>
                 <div className="text-xl font-bold text-primary">
                    {selectedProduct.price.toFixed(2)} TND
                     <span className="text-sm font-normal text-muted-foreground"> / {selectedProduct.unit}</span>
                  </div>
              </div>
            </DialogHeader>
            <div className="grid gap-4 py-4">
               <div className="relative aspect-video w-full">
                   <Image
                      src={selectedProduct.imageUrl}
                      alt={selectedProduct.name}
                      fill
                      className="rounded-md object-cover"
                      data-ai-hint={selectedProduct['data-ai-hint']}
                    />
               </div>
              <p className="text-sm text-muted-foreground">
                {selectedProduct.description}
              </p>
            </div>
             <DialogFooter>
              {role === 'Admin' && <Button type="button" variant="outline" onClick={() => handleOpenEditModal(selectedProduct)}><Edit className="mr-2 h-4 w-4" /> Modifier</Button>}
              <Button type="button" variant="secondary" onClick={() => setSelectedProduct(null)}>
                Fermer
              </Button>
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>

      {/* Add/Edit Product Modal */}
      <Dialog open={isProductModalOpen} onOpenChange={setProductModalOpen}>
        <DialogContent>
            <ProductForm 
                product={productToEdit} 
                onSave={handleSaveProduct} 
                onCancel={() => { setProductModalOpen(false); setProductToEdit(null); }} 
            />
        </DialogContent>
      </Dialog>
    </div>
  );
}
