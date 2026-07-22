import  ProductCard from "../home/FeaturedProducts/ProductCard";


export default function RelatedProducts() {
  return (
    <section className="max-w-7xl mx-auto px-3 md:px-5 py-12">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-semibold">
          Related Products
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 md:gap-5">
          <ProductCard
          
          />
        
      </div>
    </section>
  );
}