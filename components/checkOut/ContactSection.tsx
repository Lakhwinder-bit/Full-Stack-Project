"use client";

export default function ContactSection() {
  return (
    <section className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-900">
          Contact Information
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          We'll use these details to send your order confirmation.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* First Name */}
        <div className="relative">
          <input
            type="text"
            placeholder=" "
            className="peer h-14 w-full rounded-2xl border border-gray-300 bg-white px-4 text-gray-900 outline-none transition focus:border-black"
          />

          <label className="absolute left-4 top-4 bg-white px-1 text-gray-500 transition-all
          peer-placeholder-shown:top-4
          peer-placeholder-shown:text-base
          peer-focus:-top-2
          peer-focus:text-xs
          peer-focus:text-black">
            First Name
          </label>
        </div>

        {/* Last Name */}
        <div className="relative">
          <input
            type="text"
            placeholder=" "
            className="peer h-14 w-full rounded-2xl border border-gray-300 bg-white px-4 outline-none transition focus:border-black"
          />

          <label className="absolute left-4 top-4 bg-white px-1 text-gray-500 transition-all
          peer-placeholder-shown:top-4
          peer-placeholder-shown:text-base
          peer-focus:-top-2
          peer-focus:text-xs
          peer-focus:text-black">
            Last Name
          </label>
        </div>

        {/* Email */}
        <div className="relative md:col-span-2">
          <input
            type="email"
            placeholder=" "
            className="peer h-14 w-full rounded-2xl border border-gray-300 bg-white px-4 outline-none transition focus:border-black"
          />

          <label className="absolute left-4 top-4 bg-white px-1 text-gray-500 transition-all
          peer-placeholder-shown:top-4
          peer-placeholder-shown:text-base
          peer-focus:-top-2
          peer-focus:text-xs
          peer-focus:text-black">
            Email Address
          </label>
        </div>

        {/* Phone */}
        <div className="relative md:col-span-2">
          <input
            type="tel"
            placeholder=" "
            className="peer h-14 w-full rounded-2xl border border-gray-300 bg-white px-4 outline-none transition focus:border-black"
          />

          <label className="absolute left-4 top-4 bg-white px-1 text-gray-500 transition-all
          peer-placeholder-shown:top-4
          peer-placeholder-shown:text-base
          peer-focus:-top-2
          peer-focus:text-xs
          peer-focus:text-black">
            Phone Number
          </label>
        </div>
      </div>

      {/* Newsletter */}
      <label className="mt-6 flex items-center gap-3">
        <input
          type="checkbox"
          className="h-5 w-5 rounded border-gray-300 accent-black"
        />

        <span className="text-sm text-gray-600">
          Email me about new products and exclusive offers.
        </span>
      </label>
    </section>
  );
}