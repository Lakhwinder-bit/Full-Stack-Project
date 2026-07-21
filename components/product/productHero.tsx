export default function ProductsHero() {
  return (
    <section className="mx-auto p-3 md:p-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="mt-5 mb-2 text-xl font-semibold text-gray-900 md:text-4xl">
            All Collections
          </h1>

          <p className="max-w-xl text-sm text-gray-600 md:text-base">
            Explore our complete range of stylish and comfortable clothing for
            everyone.
          </p>
        </div>
      </div>
    </section>
  );
}