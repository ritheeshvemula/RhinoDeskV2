import { type Category } from '@/lib/types';

// This file is now for client-side or shared data structures and mock data.
// Server-side data fetching has been moved to lib/firebase-server.ts

export const categories: Category[] = [
  {
    id: 'tables',
    name: 'Tables',
    imageId: 'category-tables',
    products: [
      { name: 'MD Table' },
      { name: 'Conference Table', types: ['U', 'Pill', 'Rectangular', 'Curvilinear'] },
      { name: 'Discussion Table', types: ['Rectangular', 'Round', 'PLB', 'Glass'] },
      { name: 'Manager Table' },
      { name: 'Computer Table' },
      { name: 'Student Desk/Bench' },
      { name: 'Workstation', types: ['Modular', 'PLB', 'Open Type'] },
      { name: 'Motorised Lift Table' },
      { name: 'Reception Table' },
      { name: 'Restaurant/Café' },
      { name: 'Cabin Table' },
      { name: 'Clerk/Office Table' },
    ],
  },
  {
    id: 'office-chairs',
    name: 'Chairs',
    imageId: 'category-chairs',
    products: [
      { name: 'High Back' },
      { name: 'Medium Back' },
      { name: 'Plastic' },
      { name: 'Wooden' },
      { name: 'Student/Training' },
      { name: 'Boss Chair' },
      { name: 'Lounge/Café/Bar' },
      { name: 'Visitor Chairs' },
      { name: 'Waiting Chairs' },
      { name: 'Barstool' },
    ],
  },
  {
    id: 'storage-systems',
    name: 'Storage Systems',
    imageId: 'category-storage',
    products: [
      { name: 'PLB', types: ['Almirah', 'Pedestal', 'Cabinets'] },
      {
        name: 'Steel Storage Systems',
        types: [
          'File Cabinet (2-3-4 Drawers, File Pockets)',
          'Almirahs (With Locker, Without Locker, Glass Door, Minor)',
          'Industrial Lockers (6, 8, 12, 16, 18)',
          'Bookcase',
          'Slotted Angle Racks',
        ],
      },
    ],
  },
    {
    id: 'boards',
    name: 'Boards',
    imageId: 'category-boards',
    products: [
      { name: 'Writing Board', types: ['White', 'Green', 'Black', 'Blue'] },
      { name: 'Display Board', types: ['Pin-up', 'Cork', 'Exhibition', 'Shutter', 'Slider', 'Grooved', 'Perforated'] },
    ],
  },
  {
    id: 'podiums',
    name: 'Podiums',
    imageId: 'category-podiums',
    products: [{ name: 'Stands', types: ['Tripod', '4 leg'] }],
  },
  {
    id: 'magazine-stands',
    name: 'Magazine Stands',
    imageId: 'category-podiums',
    products: [{ name: 'PLB' }, { name: 'Acrylic' }],
  },
];


export async function getCategories(): Promise<Category[]> {
  // Simulate async fetch if needed, e.g., from a JSON file or a CMS
  await new Promise(resolve => setTimeout(resolve, 100));
  return categories;
}

export async function getCategoryById(id: string): Promise<Category | null> {
  // Simulate async fetch
  await new Promise(resolve => setTimeout(resolve, 100));
  return categories.find((c) => c.id === id) || null;
}
