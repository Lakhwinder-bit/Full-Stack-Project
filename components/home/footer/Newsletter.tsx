export default function Newsletter() {
  return (
    <div>
      <h3 className="mb-5 text-lg font-semibold text-white">
        Newsletter
      </h3>

      <p className="mb-5 text-gray-400">
        Subscribe to receive updates on new arrivals,
        exclusive offers, and promotions.
      </p>

      <form className="space-y-3">
        <input
          type="email"
          placeholder="Enter your email"
          className="w-full rounded-full border border-gray-700 bg-transparent px-5 py-3 text-white outline-none placeholder:text-gray-500 focus:border-white"
        />

        <button
          className="w-full rounded-full bg-white px-5 py-3 font-medium text-black transition hover:bg-gray-200"
        >
          Subscribe
        </button>
      </form>
    </div>
  );
}