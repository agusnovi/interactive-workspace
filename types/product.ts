export type ProductCategory = 'desk' | 'chair' | 'monitor' | 'lamp' | 'plant';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  image: string;
  thumbnail: string;
  price: number;
}

export interface WorkspaceItem extends Product {
  instanceId: string;
  x: number | null;
  y: number | null;
  scale: number;
}
