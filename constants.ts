import { Product, Testimonial, Bundle } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'j1',
    name: 'Cold Press Juice',
    category: 'Juices',
    description: 'Deeply detoxifying organic kale, celery, and granny smith apple.',
    ingredients: ['Kale', 'Cucumber', 'Celery', 'Green Apple', 'Lemon', 'Ginger'],
    price: 12.50,
    image: 'https://images.unsplash.com/photo-1770842596764-87497bddf968?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwcm9maWxlLXBhZ2V8MXx8fGVufDB8fHx8fA%3D%3D',
    isBestSeller: true
  },
  {
    id: 'j3',
    name: 'Beet Root Puree',
    category: 'Juices',
    description: 'Invigorating beet, granola, and blueberry for enhanced blood flow and vitality.',
    ingredients: ['Beetroot', 'Beet', 'Granola', 'Blueberry', 'Mint'],
    price: 11.50,
    image: 'https://images.unsplash.com/photo-1770840106374-411196da97d4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwcm9maWxlLXBhZ2V8MXx8fGVufDB8fHx8fA%3D%3D',
    isNew: true
  },
  {
    id: 'j4',
    name: 'Sun-Kissed Citrus',
    category: 'Juices',
    description: 'A vibrant burst of Vitamin C with organic valencia oranges and tropical pineapple.',
    ingredients: ['Orange', 'Pineapple', 'Golden Beet', 'Lime'],
    price: 12.00,
    image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?q=80&w=1000&auto=format&fit=crop',
    isBestSeller: true
  },
  {
    id: 's1',
    name: 'Blue Velvet',
    category: 'Smoothies',
    description: 'Coconut milk, blue spirulina, and frozen banana for a creamy, antioxidant-rich meal.',
    ingredients: ['Coconut Milk', 'Banana', 'Blue Spirulina', 'Dates', 'Cashew Butter'],
    price: 14.00,
    image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?q=80&w=1000&auto=format&fit=crop',
    isNew: true
  },
  {
    id: 'w4',
    name: 'Granola Ritual Bar',
    category: 'Wellness',
    description: 'A dense, satisfying bar of slow-roasted oats and raw honey to sustain your energy.',
    ingredients: ['Organic Rolled Oats', 'Raw Wildflower Honey', 'Toasted Almonds', 'Chia Seeds', '70% Dark Chocolate'],
    price: 6.50,
    image: 'https://images.unsplash.com/photo-1590080874088-eec64895b423?q=80&w=1000&auto=format&fit=crop',
    isNew: true
  },
  {
    id: 'hn1',
    name: 'Zucchini Pesto Noodles',
    category: 'Healthy Noodles',
    description: 'Spiralized organic zucchini tossed in a house-made pine nut and basil pesto.',
    ingredients: ['Zucchini', 'Pine Nuts', 'Basil', 'Extra Virgin Olive Oil', 'Nutritional Yeast'],
    price: 18.00,
    image: 'https://images.unsplash.com/photo-1770840771051-23e60ef4def6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwcm9maWxlLXBhZ2V8MXx8fGVufDB8fHx8fA%3D%3D',
    isBestSeller: true
  },
  {
    id: 'hn2',
    name: 'Spicy Peanut Soba',
    category: 'Healthy Noodles',
    description: 'Buckwheat soba noodles with a creamy spicy peanut sauce and garden vegetables.',
    ingredients: ['Buckwheat Soba', 'Peanuts', 'Ginger', 'Chili Oil', 'Red Cabbage', 'Edamame'],
    price: 17.50,
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'hn4',
    name: 'Glass Forest Noodles',
    category: 'Healthy Noodles',
    description: 'Sweet potato glass noodles with sautéed wild mushrooms and cold-pressed garlic oil.',
    ingredients: ['Sweet Potato Noodles', 'Wild Mushrooms', 'Garlic', 'Tamari', 'Sesame'],
    price: 18.50,
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=1000&auto=format&fit=crop',
    isNew: true
  },
  {
    id: 'hn5',
    name: 'Sesame Ginger Kelp Noodles',
    category: 'Healthy Noodles',
    description: 'Mineral-rich kelp noodles tossed in a creamy sesame ginger dressing with rainbow peppers.',
    ingredients: ['Kelp Noodles', 'Tahini', 'Ginger', 'Red Pepper', 'Edamame', 'Black Sesame Seeds'],
    price: 19.00,
    image: 'https://images.unsplash.com/photo-1552611052-33e04de081de?q=80&w=1000&auto=format&fit=crop',
    isNew: true
  },
  {
    id: 'w2',
    name: 'Whole wheat pasta Papardelle',
    category: 'Wellness',
    description: 'A potent concentrated shot of Pasta Wheat , Beef, and oil of oregano.',
    ingredients: ['Wheat Pasta', 'Lemon', 'Oil of Oregano', 'Cayenne', 'Beef'],
    price: 7.00,
    image: 'https://images.unsplash.com/photo-1611270629569-8b357cb88da9?q=80&w=1000&auto=format&fit=crop',
    isBestSeller: true
  },
  {
    id: 'w3',
    name: 'Midnight Charcoal',
    category: 'Wellness',
    description: 'Deeply clarifying activated charcoal with alkaline water and fresh lime.',
    ingredients: ['Activated Charcoal', 'Lime', 'Alkaline Water', 'Agave'],
    price: 8.50,
    image: 'https://images.unsplash.com/photo-1770841020387-879ee492f139?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    isNew: true
  },
  {
    id: 'b2',
    name: 'Mediterranean Salad Bowl',
    category: 'Bowls',
    description: 'Quinoa base with cucumber, chickpeas, and a lemon tahini dressing.',
    ingredients: ['Quinoa', 'Chickpeas', 'Cucumber', 'Cherry Tomatoes', 'Tahini'],
    price: 15.50,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1000&auto=format&fit=crop'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah J.',
    role: 'Nutritionist, NYC',
    quote: "The quality of ingredients in the Green Elixir is genuinely unmatched. It's the only brand I trust for my clients."
  },
  {
    id: '2',
    name: 'Mark T.',
    role: 'Creative Director, LA',
    quote: "Garden Joost made my wellness routine effortless. The subscriptions are a game changer for a busy lifestyle."
  }
];

export const BUNDLES: Bundle[] = [
  {
    id: 'bun1',
    name: 'The Rainbow Reset',
    description: 'Experience the full spectrum of garden nutrition. A mix of 6 diverse cold-pressed bottles.',
    price: 68.00,
    items: ['1x Green Elixir', '1x Ruby Roots', '1x Sun-Kissed Citrus', '1x Midnight Charcoal', '1x Blue Velvet', '1x Sunshine Shot'],
    image: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?q=80&w=1000&auto=format&fit=crop'
  }
];