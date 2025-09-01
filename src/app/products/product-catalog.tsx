
'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { products, productCategories } from '@/lib/data';
import type { Product, ProductCategory } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

export default function ProductCatalog() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'all'>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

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
      </div>

      <Dialog open={!!selectedProduct} onOpenChange={(isOpen) => !isOpen && setSelectedProduct(null)}>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <div key={product.id} onClick={() => setSelectedProduct(product)} className="cursor-pointer">
              <Card className="overflow-hidden flex flex-col h-full">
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
              <Button type="button" variant="secondary" onClick={() => setSelectedProduct(null)}>
                Fermer
              </Button>
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}
