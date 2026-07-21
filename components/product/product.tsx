import ProductsHero from "../product/productHero";
import FilterBar from "../product/filterProduct";
import ProductGrid from "../home/FeaturedProducts/ProductCard";

export default function Products() {
  return (
    <main className="overflow-x-hidden bg-[#fff7ed]">
      <ProductsHero />

      <section className="mx-auto p-3 md:p-8">
        <FilterBar />
           <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                <ProductGrid />
                <ProductGrid />
                <ProductGrid />
                <ProductGrid />
                <ProductGrid />
                <ProductGrid />
                <ProductGrid />
                <ProductGrid />
                <ProductGrid />
                </div>
      </section>
    </main>
  );
}