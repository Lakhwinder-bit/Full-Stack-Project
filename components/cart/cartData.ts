export interface CartItemType {
  id: number;
  title: string;
  image: string;
  price: number;
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

const cartItems: CartItemType[] = [
  {
    id: 1,
    title: "Premium Cotton T-Shirt",
    image: "/images/product1.jpg",
    price: 350,
    quantity: 2,
    selectedSize: "M",
    selectedColor: "Black",
  },
  {
    id: 2,
    title: "Oversized Hoodie",
    image: "/images/product2.jpg",
    price: 700,
    quantity: 1,
    selectedSize: "L",
    selectedColor: "Gray",
  },
];

export default cartItems;