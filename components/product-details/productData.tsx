const product = {
  id: 1,
  title: "Premium Cotton T-Shirt",
  price: 999,
  oldPrice: 1499,
  discountPrice: 30,
  variants: [
    {
      color: "black",
      image: [
        "/images/product1.jpg",
        "/images/product2.jpg",
        "/images/product3.jpg",
      ],
    },
    {
      color: "red",
      image: [
        "/images/product4.jpg",
        "/images/product5.jpg",
      ],
    },
  ],
  size: [
    { name: "S", available: true },
    { name: "M", available: true },
    { name: "L", available: true },
    { name: "XL", available: false },
  ],
};