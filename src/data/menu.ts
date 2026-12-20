export type MenuItem = {
  id: string;
  name: string;
  category: string;
  priceUzs: number;
  prepTimeMin: number;
  imagePath: string;
};

export const menuItems: MenuItem[] = [
  { id: 'plov', name: 'Plov', category: 'Main dishes', priceUzs: 65000, prepTimeMin: 60, imagePath: 'placeholder:plov' },
  { id: 'lagmon', name: "Lag'mon", category: 'Main dishes', priceUzs: 45000, prepTimeMin: 30, imagePath: 'placeholder:lagmon' },
  { id: 'shorva', name: 'Shorva', category: 'Main dishes', priceUzs: 30000, prepTimeMin: 40, imagePath: 'placeholder:shorva' },
  { id: 'somsa', name: 'Somsa', category: 'Starters', priceUzs: 45000, prepTimeMin: 25, imagePath: 'placeholder:somsa' },
  { id: 'achichuk-salat', name: 'Achichuk salat', category: 'Salads', priceUzs: 20000, prepTimeMin: 10, imagePath: 'placeholder:achichuk-salat' },
  { id: 'choy', name: 'Choy', category: 'Drinks', priceUzs: 10000, prepTimeMin: 5, imagePath: 'placeholder:choy' },
];

export function formatPrice(priceUzs: number): string {
  return `${priceUzs.toLocaleString('en-US')} UZS`;
}
