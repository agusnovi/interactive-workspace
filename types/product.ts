export type Category = 'desk' | 'chair' | 'monitor' | 'lamp' | 'plant';

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  image: string;
  thumbnail: string;
}
