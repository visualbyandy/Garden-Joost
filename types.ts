
export type Category = 'Juices' | 'Smoothies' | 'Wellness' | 'Healthy Noodles' | 'Bowls';

export interface Product {
  id: string;
  name: string;
  category: Category;
  description: string;
  ingredients: string[];
  price: number;
  image: string;
  isNew?: boolean;
  isBestSeller?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Testimonial {
  id: string;
  name: string;
  quote: string;
  role: string;
}

export interface Bundle {
  id: string;
  name: string;
  description: string;
  price: number;
  items: string[];
  image: string;
}
