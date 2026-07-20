import TestimonialCard from "./TestimonialCard";

const testimonials = [
  {
    image: "/images/users/user-1.jpg",
    name: "John Carter",
    role: "Verified Customer",
    review:
      "Amazing quality and fast delivery. The product exceeded my expectations.",
  },
  {
    image: "/images/users/user-2.jpg",
    name: "Sarah Wilson",
    role: "Verified Customer",
    review:
      "Excellent shopping experience. The support team was very helpful.",
  },
  {
    image: "/images/users/user-3.jpg",
    name: "David Smith",
    role: "Verified Customer",
    review:
      "Beautiful packaging and premium quality. I'll definitely order again.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4">
        {/* Heading */}
        <div className="mb-14 text-center">
          <span className="text-sm font-semibold uppercase tracking-[3px] text-gray-500">
            Testimonials
          </span>

          <h2 className="mt-3 text-4xl font-bold">
            What Our Customers Say
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-500">
            Thousands of happy customers trust our products for quality,
            comfort, and premium shopping experience.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {testimonials.map((item) => (
            <TestimonialCard
              key={item.name}
              image={item.image}
              name={item.name}
              role={item.role}
              review={item.review}
            />
          ))}
        </div>
      </div>
    </section>
  );
}