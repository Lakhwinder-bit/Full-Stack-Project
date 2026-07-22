"use client";
import Breadcrumb from "./Breadcrumb";
import ProductGallery from "./ProductGallery";
import ProductInfo from "./ProductInfo";
import ShippingInfo from "./ShipInfo";
import ProductReviews from "./ProductReviews";
import ProductFAQ from "./ProductFAQ";
import RelatedProducts from "./RealitedProduct";
import Product  from "../product-details/productData";

interface Props {
  id: string;
}

export default function ProductDetails({ id }: Props) {
  const product = Product.find((item)=> item.id === Number(id))
  // const product = Product.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-2xl font-semibold">
          Product Not Found
        </h2>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#fff7ed]">
      <Breadcrumb title={product.title} />

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-3 py-6 md:px-5">
        <h1 className="mb-2 text-2xl font-semibold md:text-4xl">
          Product Details
        </h1>

        <p className="text-sm text-gray-600 md:text-lg">
          Premium quality collection designed for everyday comfort and style.
        </p>
      </section>

      {/* Product Details */}
      <section className="mx-auto max-w-7xl px-3 py-5 md:px-5">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <ProductGallery product={product} />
          <ProductInfo product={product} />
        </div>
      </section>

      {/* Extra Sections */}
      <ShippingInfo />
      <ProductReviews />
      <ProductFAQ />
      <RelatedProducts />
    </main>
  );
}