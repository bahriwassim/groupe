import type { Product, Client, Order, ProductCategory, OrderStatus } from './types';

export const products: Product[] = [
  { id: 'prod-001', name: 'Croissant au Beurre', category: 'Pain/Viennoiserie', price: 2.5, imageUrl: 'https://picsum.photos/400/300', description: 'Un classique feuilleté et doré.', 'data-ai-hint': 'croissant pastry' },
  { id: 'prod-002', name: 'Pain au Chocolat', category: 'Pain/Viennoiserie', price: 2.8, imageUrl: 'https://picsum.photos/400/300', description: 'Délicieux pain au chocolat avec barres de chocolat fondantes.', 'data-ai-hint': 'chocolate pastry' },
  { id: 'prod-003', name: 'Éclair au Chocolat', category: 'Sucré', price: 4.5, imageUrl: 'https://picsum.photos/400/300', description: 'Pâte à choux garnie de crème pâtissière au chocolat.', 'data-ai-hint': 'chocolate eclair' },
  { id: 'prod-004', name: 'Tarte au Citron Meringuée', category: 'Sucré', price: 5.0, imageUrl: 'https://picsum.photos/400/300', description: 'Un équilibre parfait entre l\'acidité du citron et la douceur de la meringue.', 'data-ai-hint': 'lemon tart' },
  { id: 'prod-005', name: 'Quiche Lorraine', category: 'Salé', price: 6.0, imageUrl: 'https://picsum.photos/400/300', description: 'Garniture crémeuse avec lardons et fromage sur une pâte brisée.', 'data-ai-hint': 'quiche lorraine' },
  { id: 'prod-006', name: 'Mini-Pizza', category: 'Salé', price: 3.5, imageUrl: 'https://picsum.photos/400/300', description: 'Une bouchée savoureuse de pizza.', 'data-ai-hint': 'mini pizza' },
  { id: 'prod-007', name: 'Jus d\'Orange Frais', category: 'Jus/Boissons', price: 4.0, imageUrl: 'https://picsum.photos/400/300', description: '100% pur jus d\'oranges pressées.', 'data-ai-hint': 'orange juice' },
  { id: 'prod-008', name: 'Plateau de Canapés', category: 'Buffets', price: 45.0, imageUrl: 'https://picsum.photos/400/300', description: 'Assortiment de 20 canapés variés pour vos événements.', 'data-ai-hint': 'canape platter' },
  { id: 'prod-009', name: 'Baguette Tradition', category: 'Pain/Viennoiserie', price: 1.2, imageUrl: 'https://picsum.photos/400/300', description: 'Croûte croustillante et mie aérée.', 'data-ai-hint': 'baguette bread' },
  { id: 'prod-010', name: 'Macaron Assortiment', category: 'Sucré', price: 12.0, imageUrl: 'https://picsum.photos/400/300', description: 'Boîte de 6 macarons aux saveurs assorties.', 'data-ai-hint': 'macaron assortment' },
  { id: 'prod-011', name: 'Mini-Sandwichs', category: 'Buffets', price: 30.0, imageUrl: 'https://picsum.photos/400/300', description: 'Plateau de 15 mini-sandwichs.', 'data-ai-hint': 'mini sandwiches' },
  { id: 'prod-012', name: 'Smoothie Fruits Rouges', category: 'Jus/Boissons', price: 5.5, imageUrl: 'https://picsum.photos/400/300', description: 'Mélange rafraîchissant de baies.', 'data-ai-hint': 'berry smoothie' },
];

export const clients: Client[] = [
  { id: 'cli-001', name: 'Société A', taxId: 'MF123456', contact: 'M. Dupont', address: '12 rue de la Paix, Tunis' },
  { id: 'cli-002', name: 'Entreprise B', taxId: 'MF789012', contact: 'Mme. Martin', address: '45 avenue Liberté, Sousse' },
  { id: 'cli-003', name: 'Particulier C', taxId: '', contact: 'M. Chen', address: '78 boulevard de l\'Environnement, Sfax' },
];

const today = new Date();
const tomorrow = new Date(today);
tomorrow.setDate(tomorrow.getDate() + 1);
const yesterday = new Date(today);
yesterday.setDate(yesterday.getDate() - 1);

export const orders: Order[] = [
  {
    id: 'ord-001',
    orderNumber: 'BC-2024-001',
    clientId: 'cli-001',
    orderDate: yesterday,
    deliveryDate: today,
    status: 'Terminé',
    items: [
      { id: 'item-001', productId: 'prod-001', quantity: 10, unitPrice: 2.5, total: 25 },
      { id: 'item-002', productId: 'prod-003', quantity: 5, unitPrice: 4.5, total: 22.5 },
    ],
    total: 47.5,
    advance: 20,
    remaining: 27.5,
  },
  {
    id: 'ord-002',
    orderNumber: 'BC-2024-002',
    clientId: 'cli-002',
    orderDate: yesterday,
    deliveryDate: tomorrow,
    status: 'En fabrication',
    items: [
      { id: 'item-003', productId: 'prod-005', quantity: 12, unitPrice: 6.0, total: 72 },
    ],
    total: 72,
    advance: 72,
    remaining: 0,
  },
  {
    id: 'ord-003',
    orderNumber: 'BC-2024-003',
    clientId: 'cli-003',
    orderDate: today,
    deliveryDate: tomorrow,
    status: 'Validé',
    items: [
      { id: 'item-004', productId: 'prod-007', quantity: 20, unitPrice: 4.0, total: 80 },
      { id: 'item-005', productId: 'prod-008', quantity: 1, unitPrice: 45.0, total: 45 },
    ],
    total: 125,
    advance: 50,
    remaining: 75,
  },
  {
    id: 'ord-004',
    orderNumber: 'BC-2024-004',
    clientId: 'cli-001',
    orderDate: today,
    deliveryDate: new Date(today.getTime() + 2 * 24 * 60 * 60 * 1000),
    status: 'Saisi',
    items: [
      { id: 'item-006', productId: 'prod-010', quantity: 3, unitPrice: 12.0, total: 36 },
    ],
    total: 36,
    advance: 0,
    remaining: 36,
  },
    {
    id: 'ord-005',
    orderNumber: 'BC-2024-005',
    clientId: 'cli-002',
    orderDate: new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000),
    deliveryDate: yesterday,
    status: 'Terminé',
    items: [
      { id: 'item-007', productId: 'prod-002', quantity: 20, unitPrice: 2.8, total: 56 },
    ],
    total: 56,
    advance: 56,
    remaining: 0,
  },
];

export const productCategories: ProductCategory[] = ['Salé', 'Sucré', 'Buffets', 'Pain/Viennoiserie', 'Jus/Boissons'];
export const orderStatuses: OrderStatus[] = ['Saisi', 'Validé', 'En fabrication', 'Terminé', 'Annulé'];
