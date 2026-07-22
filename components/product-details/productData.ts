const Product = [
  {
    id: 1,
    title: "Premium Cotton T-Shirt",
    price: 999,
    oldPrice: 1499,
    discountPrice: 30,
    variants: [
      {
        color: "black",
        image: [
          "/images/black-girl 1.png",
          "/images/black-girl 4.png",
          "/images/black-girl 3.png",
          "/images/black-girl 5.png",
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
  },
];

export default Product;