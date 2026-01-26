export interface ProductImage {
  _type: 'image';
  asset: {
    _ref: string;
    _type: 'reference';
  };
}

export interface Slug {
  _type: 'slug';
  current: string;
}

export interface Product {
  _id: string;
  image: ProductImage[];
  name: string;
  slug: Slug;
  price: number;
  details: string;
  selectedSize?: string; // Optional because not all products might have it initially
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Banner {
  image: ProductImage;
  buttonText: string;
  product: string;
  desc: string;
  smallText: string;
  midText: string;
  largeText1: string;
  largeText2: string;
  discount: string;
  saleTime: string;
}

export interface ContextValues {
  showCart: boolean;
  setShowCart: (show: boolean) => void;
  cartItems: CartItem[];
  totalPrice: number;
  totalQuantities: number;
  qty: number;
  incQty: () => void;
  decQty: () => void;
  onAdd: (product: Product, quantity: number, selectedSize?: string) => void;
  toggleCartItemQuanitity: (id: string, value: 'inc' | 'dec', selectedSize?: string) => void;
  onRemove: (product: CartItem) => void;
  setCartItems: React.Dispatch<React.SetStateAction<CartItem[]>>;
  setTotalPrice: React.Dispatch<React.SetStateAction<number>>;
  setTotalQuantities: React.Dispatch<React.SetStateAction<number>>;
}
