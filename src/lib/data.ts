import type { Product, Client, Order, ProductCategory, OrderStatus } from './types';

export const productCategories: ProductCategory[] = [
  'Salé', 
  'Sucré', 
  'Buffets', 
  'Pain/Viennoiserie', 
  'Jus/Boissons',
  'Traditionnel',
  'Biscuit',
  'Pâtisserie Fine',
  'Gâteaux Français',
  'Cakes',
  'Tartes',
  'Gâteaux Tunisiens'
];

export const products: Product[] = [
  // Labo Traditionnel
  { id: 'trad-001', name: 'Macaron', category: 'Traditionnel', price: 1.8, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Coques colorées et savoureuses.', 'data-ai-hint': 'macaron' },
  { id: 'trad-002', name: 'Kaak amande', category: 'Traditionnel', price: 2.0, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Biscuit sec aux amandes.', 'data-ai-hint': 'almond biscuit' },
  { id: 'trad-003', name: 'Kaak zbayda', category: 'Traditionnel', price: 1.5, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Biscuit traditionnel tunisien.', 'data-ai-hint': 'tunisian biscuit' },
  { id: 'trad-004', name: 'Kaak dattes', category: 'Traditionnel', price: 1.7, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Biscuit fourré aux dattes.', 'data-ai-hint': 'date biscuit' },
  { id: 'trad-005', name: 'Anis GM', category: 'Traditionnel', price: 1.2, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Biscuit à l\'anis grand modèle.', 'data-ai-hint': 'aniseed biscuit' },
  { id: 'trad-006', name: 'Anis PM', category: 'Traditionnel', price: 0.8, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Biscuit à l\'anis petit modèle.', 'data-ai-hint': 'aniseed biscuit' },
  { id: 'trad-007', name: 'Petit four amande', category: 'Traditionnel', price: 2.2, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Petit gâteau sec aux amandes.', 'data-ai-hint': 'almond petit four' },
  { id: 'trad-008', name: 'Ghrabia homes', category: 'Traditionnel', price: 1.5, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Ghriba à la farine de pois chiche.', 'data-ai-hint': 'chickpea cookie' },
  { id: 'trad-009', name: 'Ghraiba droo', category: 'Traditionnel', price: 1.6, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Ghriba à la farine de sorgho.', 'data-ai-hint': 'sorghum cookie' },
  { id: 'trad-010', name: 'Ghraiba blanche', category: 'Traditionnel', price: 1.4, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Ghriba blanche traditionnelle.', 'data-ai-hint': 'white cookie' },
  { id: 'trad-011', name: 'Makroudh dattes', category: 'Traditionnel', price: 2.0, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Pâtisserie à la semoule fourrée aux dattes.', 'data-ai-hint': 'date makroudh' },
  { id: 'trad-012', name: 'Makroudh amandes', category: 'Traditionnel', price: 2.5, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Pâtisserie à la semoule fourrée aux amandes.', 'data-ai-hint': 'almond makroudh' },
  { id: 'trad-013', name: 'Makroudh PM', category: 'Traditionnel', price: 1.5, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Petit makroudh.', 'data-ai-hint': 'small makroudh' },

  // Laboratoire Biscuit
  { id: 'bisc-001', name: 'Biscuit soleil', category: 'Biscuit', price: 1.0, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Biscuit en forme de soleil.', 'data-ai-hint': 'sun biscuit' },
  { id: 'bisc-002', name: 'Biscuit petit four vanille', category: 'Biscuit', price: 1.2, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Petit four à la vanille.', 'data-ai-hint': 'vanilla biscuit' },
  { id: 'bisc-003', name: 'Biscuit petit four chocolat', category: 'Biscuit', price: 1.2, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Petit four au chocolat.', 'data-ai-hint': 'chocolate biscuit' },
  { id: 'bisc-004', name: 'Biscuit sablé', category: 'Biscuit', price: 1.0, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Biscuit sablé fondant.', 'data-ai-hint': 'shortbread biscuit' },
  { id: 'bisc-005', name: 'Biscuit palmier', category: 'Biscuit', price: 1.5, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Biscuit feuilleté caramélisé.', 'data-ai-hint': 'palmier biscuit' },
  { id: 'bisc-006', name: 'Bachkoutou sésame', category: 'Biscuit', price: 1.3, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Biscuit tunisien au sésame.', 'data-ai-hint': 'sesame biscuit' },
  { id: 'bisc-007', name: 'Bachkoutou ketan', category: 'Biscuit', price: 1.3, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Biscuit tunisien aux graines de lin.', 'data-ai-hint': 'flaxseed biscuit' },
  { id: 'bisc-008', name: 'Biscuit cookies vanille', category: 'Biscuit', price: 1.8, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Cookie à la vanille et pépites de chocolat.', 'data-ai-hint': 'vanilla cookie' },
  { id: 'bisc-009', name: 'Biscuit cookies chocolat', category: 'Biscuit', price: 1.8, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Cookie tout chocolat.', 'data-ai-hint': 'chocolate cookie' },
  { id: 'bisc-010', name: 'Barazekh', category: 'Biscuit', price: 2.0, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Biscuit syrien au sésame et pistaches.', 'data-ai-hint': 'barazekh biscuit' },
  { id: 'bisc-011', name: 'Yoyo PM', category: 'Biscuit', price: 1.0, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Beignet tunisien petit modèle.', 'data-ai-hint': 'small yoyo' },
  { id: 'bisc-012', name: 'Yoyo GM', category: 'Biscuit', price: 1.5, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Beignet tunisien grand modèle.', 'data-ai-hint': 'large yoyo' },
  { id: 'bisc-013', name: 'Langue de chat', category: 'Biscuit', price: 0.8, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Biscuit fin et croustillant.', 'data-ai-hint': 'cat tongue biscuit' },
  
  // Veinoiserie -> Pain/Viennoiserie
  { id: 'vien-001', name: 'Croissant nature', category: 'Pain/Viennoiserie', price: 2.5, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Un classique feuilleté et doré.', 'data-ai-hint': 'croissant pastry' },
  { id: 'vien-002', name: 'Pain chocolat', category: 'Pain/Viennoiserie', price: 2.8, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Délicieux pain au chocolat fondant.', 'data-ai-hint': 'chocolate pastry' },
  { id: 'vien-003', name: 'Croissant amande', category: 'Pain/Viennoiserie', price: 3.2, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Croissant garni de crème d\'amandes.', 'data-ai-hint': 'almond croissant' },
  { id: 'vien-004', name: 'Shneck', category: 'Pain/Viennoiserie', price: 3.0, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Pain aux raisins en spirale.', 'data-ai-hint': 'raisin pastry' },
  { id: 'vien-005', name: 'Mini croissant', category: 'Pain/Viennoiserie', price: 1.5, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Version miniature du classique.', 'data-ai-hint': 'mini croissant' },
  { id: 'vien-006', name: 'Mini pain chocolat', category: 'Pain/Viennoiserie', price: 1.6, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Le plaisir du pain au chocolat en petit.', 'data-ai-hint': 'mini pain chocolat' },
  { id: 'vien-007', name: 'Mini shneck', category: 'Pain/Viennoiserie', price: 1.8, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Mini pain aux raisins.', 'data-ai-hint': 'mini raisin pastry' },

  // Laboratoire Cheese -> Pâtisserie Fine
  { id: 'fine-001', name: 'Fondant au chocolat', category: 'Pâtisserie Fine', price: 7.0, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Coeur coulant au chocolat intense.', 'data-ai-hint': 'chocolate fondant' },
  { id: 'fine-002', name: 'Tarte royale chocolat', category: 'Pâtisserie Fine', price: 8.0, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Tarte riche au chocolat.', 'data-ai-hint': 'royal chocolate tart' },
  { id: 'fine-003', name: 'Gateaux americans', category: 'Pâtisserie Fine', price: 6.5, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Gâteau de style américain.', 'data-ai-hint': 'american cake' },
  { id: 'fine-004', name: 'Cheese cake', category: 'Pâtisserie Fine', price: 7.5, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Gâteau au fromage frais et onctueux.', 'data-ai-hint': 'cheesecake' },
  { id: 'fine-005', name: 'Mini cheese cake', category: 'Pâtisserie Fine', price: 4.0, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Portion individuelle de cheesecake.', 'data-ai-hint': 'mini cheesecake' },
  { id: 'fine-006', name: 'Tarte amande effilé', category: 'Pâtisserie Fine', price: 6.0, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Tarte garnie d\'amandes effilées.', 'data-ai-hint': 'almond tart' },
  { id: 'fine-007', name: 'Tarte pistache', category: 'Pâtisserie Fine', price: 7.0, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Tarte savoureuse à la pistache.', 'data-ai-hint': 'pistachio tart' },
  { id: 'fine-008', name: 'Mini macaron', category: 'Pâtisserie Fine', price: 2.5, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Petit macaron coloré.', 'data-ai-hint': 'mini macaron' },
  { id: 'fine-009', name: 'Verrine succrés', category: 'Pâtisserie Fine', price: 5.0, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Dessert en verrine.', 'data-ai-hint': 'sweet verrine' },
  { id: 'fine-010', name: 'Mini fondant', category: 'Pâtisserie Fine', price: 3.5, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Petit fondant au chocolat.', 'data-ai-hint': 'mini fondant' },
  { id: 'fine-011', name: 'Mini brownies', category: 'Pâtisserie Fine', price: 3.0, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Petite part de brownie.', 'data-ai-hint': 'mini brownie' },
  { id: 'fine-012', name: 'Brownies', category: 'Pâtisserie Fine', price: 5.0, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Gâteau au chocolat et noix.', 'data-ai-hint': 'brownie' },
  
  // Laboratoire Gateaux Francais -> Gâteaux Français
  { id: 'fr-001', name: 'Entremet 15', category: 'Gâteaux Français', price: 35.0, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Entremet pour 4-6 personnes.', 'data-ai-hint': 'small entremet' },
  { id: 'fr-002', name: 'Entremet 20', category: 'Gâteaux Français', price: 50.0, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Entremet pour 8-10 personnes.', 'data-ai-hint': 'medium entremet' },
  { id: 'fr-003', name: 'Gateaux russe pistache', category: 'Gâteaux Français', price: 8.0, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Gâteau russe à la pistache.', 'data-ai-hint': 'pistachio cake' },
  { id: 'fr-004', name: 'Gateau russe noisette', category: 'Gâteaux Français', price: 8.0, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Gâteau russe à la noisette.', 'data-ai-hint': 'hazelnut cake' },
  { id: 'fr-005', name: 'Gateaux opera', category: 'Gâteaux Français', price: 9.0, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Classique opéra au café et chocolat.', 'data-ai-hint': 'opera cake' },
  { id: 'fr-006', name: 'Gateaux citron', category: 'Gâteaux Français', price: 7.5, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Gâteau frais au citron.', 'data-ai-hint': 'lemon cake' },
  { id: 'fr-007', name: 'Donuts', category: 'Gâteaux Français', price: 4.0, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Beignet américain glacé.', 'data-ai-hint': 'donut' },
  { id: 'fr-008', name: 'Millefeuille', category: 'Gâteaux Français', price: 6.0, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Pâte feuilletée et crème pâtissière.', 'data-ai-hint': 'millefeuille pastry' },
  
  // Laboratoire Cake -> Cakes
  { id: 'cake-001', name: 'Muffin', category: 'Cakes', price: 3.5, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Muffin moelleux.', 'data-ai-hint': 'muffin' },
  { id: 'cake-002', name: 'Mini cake', category: 'Cakes', price: 4.0, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Cake individuel.', 'data-ai-hint': 'mini cake' },
  { id: 'cake-003', name: 'Cake moyen', category: 'Cakes', price: 15.0, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Cake de taille moyenne.', 'data-ai-hint': 'medium cake' },
  { id: 'cake-004', name: 'Cake GM', category: 'Cakes', price: 25.0, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Grand cake à partager.', 'data-ai-hint': 'large cake' },
  { id: 'cake-005', name: 'Barquette', category: 'Cakes', price: 2.5, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Petite barquette garnie.', 'data-ai-hint': 'barquette pastry' },
  
  // Laboratoire Tarte -> Tartes
  { id: 'tarte-001', name: 'Tarte amande rond', category: 'Tartes', price: 20.0, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Tarte ronde aux amandes.', 'data-ai-hint': 'almond tart' },
  { id: 'tarte-002', name: 'Tarte amande de 8', category: 'Tartes', price: 25.0, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Tarte aux amandes pour 8 personnes.', 'data-ai-hint': 'large almond tart' },
  { id: 'tarte-003', name: 'Tarte delice', category: 'Tartes', price: 22.0, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Tarte gourmande.', 'data-ai-hint': 'gourmet tart' },
  { id: 'tarte-004', name: 'Tarte royal', category: 'Tartes', price: 28.0, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Tarte royale croustillante.', 'data-ai-hint': 'royal tart' },
  { id: 'tarte-005', name: 'Libanaise', category: 'Tartes', price: 30.0, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Pâtisserie libanaise.', 'data-ai-hint': 'lebanese pastry' },
  { id: 'tarte-006', name: 'Tarte fruit frais', category: 'Tartes', price: 25.0, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Tarte garnie de fruits de saison.', 'data-ai-hint': 'fruit tart' },
  { id: 'tarte-007', name: 'Tartellettes', category: 'Tartes', price: 4.0, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Assortiment de tartelettes.', 'data-ai-hint': 'mini tarts' },

  // Laboratoire Gateaux Tunisiens -> Gâteaux Tunisiens
  { id: 'tun-001', name: 'Kaak warka', category: 'Gâteaux Tunisiens', price: 2.5, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Pâtisserie fine tunisienne.', 'data-ai-hint': 'kaak warka' },
  { id: 'tun-002', name: 'Baklawa fruits sec', category: 'Gâteaux Tunisiens', price: 3.5, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Baklawa aux fruits secs.', 'data-ai-hint': 'baklava' },
  { id: 'tun-003', name: 'Gateaux tunisiens amande', category: 'Gâteaux Tunisiens', price: 3.0, unit: 'kg', imageUrl: 'https://picsum.photos/400/300', description: 'Assortiment de gâteaux tunisiens aux amandes.', 'data-ai-hint': 'almond pastry' },
  { id: 'tun-004', name: 'Gateaux tunisiens pistache', category: 'Gâteaux Tunisiens', price: 4.0, unit: 'kg', imageUrl: 'https://picsum.photos/400/300', description: 'Assortiment de gâteaux tunisiens à la pistache.', 'data-ai-hint': 'pistachio pastry' },
  
  // Laboratoire Salés -> Salé
  { id: 'sale-001', name: 'Pate', category: 'Salé', price: 3.0, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Pâté en croûte.', 'data-ai-hint': 'savory pastry' },
  { id: 'sale-002', name: 'Mini calzone', category: 'Salé', price: 4.0, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Petit chausson farci.', 'data-ai-hint': 'mini calzone' },
  { id: 'sale-003', name: 'Roulee escalope', category: 'Salé', price: 5.0, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Roulé à l\'escalope.', 'data-ai-hint': 'meat roll' },
  { id: 'sale-004', name: 'Pizza tranche', category: 'Salé', price: 4.5, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Part de pizza.', 'data-ai-hint': 'pizza slice' },
  { id: 'sale-005', name: 'Pizza vinetta', category: 'Salé', price: 6.0, unit: 'pièce', imageUrl: 'https://picsum.photos/400/300', description: 'Pizza spéciale.', 'data-ai-hint': 'specialty pizza' },
  { id: 'sale-006', name: 'Mini sales (standard)', category: 'Salé', price: 2.0, unit: 'kg', imageUrl: 'https://picsum.photos/400/300', description: 'Assortiment de petits fours salés.', 'data-ai-hint': 'savory bites' }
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
      { id: 'item-001', productId: 'vien-001', quantity: 10, unitPrice: 2.5, total: 25 },
      { id: 'item-002', productId: 'fine-001', quantity: 5, unitPrice: 7.0, total: 35 },
    ],
    total: 60,
    advance: 20,
    remaining: 40,
    discount: 0,
    secondAdvance: 0,
  },
  {
    id: 'ord-002',
    orderNumber: 'BC-2024-002',
    clientId: 'cli-002',
    orderDate: yesterday,
    deliveryDate: tomorrow,
    status: 'En fabrication',
    items: [
      { id: 'item-003', productId: 'sale-004', quantity: 12, unitPrice: 4.5, total: 54 },
    ],
    total: 54,
    advance: 54,
    remaining: 0,
    discount: 0,
    secondAdvance: 0,
  },
  {
    id: 'ord-003',
    orderNumber: 'BC-2024-003',
    clientId: 'cli-003',
    orderDate: today,
    deliveryDate: tomorrow,
    status: 'Validé',
    items: [
      { id: 'item-004', productId: 'bisc-011', quantity: 20, unitPrice: 1.0, total: 20 },
      { id: 'item-005', productId: 'cake-001', quantity: 10, unitPrice: 3.5, total: 35 },
    ],
    total: 55,
    advance: 50,
    remaining: 5,
    discount: 0,
    secondAdvance: 0,
  },
  {
    id: 'ord-004',
    orderNumber: 'BC-2024-004',
    clientId: 'cli-001',
    orderDate: today,
    deliveryDate: new Date(today.getTime() + 2 * 24 * 60 * 60 * 1000),
    status: 'Saisi',
    items: [
      { id: 'item-006', productId: 'trad-001', quantity: 12, unitPrice: 1.8, total: 21.6 },
    ],
    total: 21.6,
    advance: 0,
    remaining: 21.6,
    discount: 0,
    secondAdvance: 0,
  },
    {
    id: 'ord-005',
    orderNumber: 'BC-2024-005',
    clientId: 'cli-002',
    orderDate: new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000),
    deliveryDate: yesterday,
    status: 'Terminé',
    items: [
      { id: 'item-007', productId: 'vien-002', quantity: 20, unitPrice: 2.8, total: 56 },
    ],
    total: 56,
    advance: 56,
    remaining: 0,
    discount: 0,
    secondAdvance: 0,
  },
];

export const orderStatuses: OrderStatus[] = ['Saisi', 'Validé', 'En fabrication', 'Terminé', 'Annulé'];
