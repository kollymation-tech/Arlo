export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  images?: string[];
  description: string;
  isNew?: boolean;
  isSale?: boolean;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Arlo Signature Hoodie",
    price: 4500,
    category: "Hoodies",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1556821835-1afaf809b752?q=80&w=800&auto=format&fit=crop",
    ],
    description: "Our signature heavyweight hoodie. Minimal design, maximum comfort. 100% premium cotton blend.",
    isNew: true,
  },
  {
    id: "2",
    name: "Essential Oversized Tee",
    price: 2200,
    category: "T-Shirts",
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=800&auto=format&fit=crop",
    description: "The perfect everyday oversized tee with a dropped shoulder and relaxed fit.",
  },
  {
    id: "3",
    name: "Utility Cargo Pants",
    price: 3800,
    category: "Pants",
    image: "https://images.unsplash.com/photo-1517438318281-228db94ac9c8?q=80&w=800&auto=format&fit=crop",
    images: [
       "https://images.unsplash.com/photo-1517438318281-228db94ac9c8?q=80&w=800&auto=format&fit=crop",
       "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Tactical streetwear cargo pants with multiple utility pockets and adjustable cuffs.",
    isSale: true,
  },
  {
    id: "4",
    name: "Boudha Street Longsleeve",
    price: 2800,
    category: "T-Shirts",
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=800&auto=format&fit=crop",
    description: "Lightweight longsleeve tee featuring subtle Arlo Boudha branding.",
  },
  {
    id: "5",
    name: "Monochrome Zip-Up",
    price: 4200,
    category: "Hoodies",
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=800&auto=format&fit=crop",
    description: "Sleek monochrome zip-up hoodie for layering.",
    isNew: true,
  },
  {
    id: "6",
    name: "Classic Track Pants",
    price: 3200,
    category: "Pants",
    image: "https://images.unsplash.com/photo-1584865288642-42078afe6942?q=80&w=800&auto=format&fit=crop",
    description: "Comfortable and stylish track pants with a clean line aesthetic.",
  },
  {
    id: "7",
    name: "Vintage Wash Tee",
    price: 2500,
    category: "T-Shirts",
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800&auto=format&fit=crop",
    description: "T-shirt with a vintage wash finish for a lived-in look.",
  },
  {
    id: "8",
    name: "Tech Fleece Joggers",
    price: 3500,
    category: "Pants",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop", // placeholder
    description: "Modern tech fleece joggers with zip pockets.",
    isSale: true,
  }
];

export const getFeaturedProducts = () => products.slice(0, 4);
export const getBestSellers = () => products.filter(p => !p.isNew).slice(0, 4);
export const getProductById = (id: string) => products.find(p => p.id === id);
