import { Star } from "lucide-react";

const reviews = [
  {
    name: "John Doe",
    rating: 5,
    review: "Amazing quality. Highly recommended.",
  },
  {
    name: "Alex",
    rating: 4,
    review: "Comfortable and premium fabric.",
  },
  {
    name: "Emma",
    rating: 5,
    review: "Exactly as shown in the pictures.",
  },
];

export default function ProductReviews() {
  return (
    <section className="max-w-7xl mx-auto px-3 md:px-5 py-12">
      <h2 className="text-2xl font-semibold mb-8">
        Customer Reviews
      </h2>

      <div className="space-y-5">
        {reviews.map((review, index) => (
          <div
            key={index}
            className="rounded-xl border bg-white p-6"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">
                {review.name}
              </h3>

              <div className="flex gap-1">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
            </div>

            <p className="mt-3 text-gray-600">
              {review.review}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}