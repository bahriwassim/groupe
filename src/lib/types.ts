export type ProductCategory =
  | 'Salé'
  | 'Sucré'
  | 'Buffets'
  | 'Pain/Viennoiserie'
  | 'Jus/Boissons'
  | 'Traditionnel'
  | 'Biscuit'
  | 'Pâtisserie Fine'
  | 'Gâteaux Français'
  | 'Cakes'
  | 'Tartes'
  | 'Gâteaux Tunisiens';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  imageUrl: string;
  description: string;
  'data-ai-hint'?: string;
}

export interface Client {
  id: string;
  name: string;
  taxId: string;
  contact: string;
  address: string;
}

export type OrderStatus = 'Saisi' | 'Validé' | 'En fabrication' | 'Terminé' | 'Annulé';

export interface OrderItem {
  id: string;
  productId: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  clientId: string;
  orderDate: Date;
  deliveryDate: Date;
  status: OrderStatus;
  items: OrderItem[];
  total: number;
  advance: number;
  remaining: number;
}
