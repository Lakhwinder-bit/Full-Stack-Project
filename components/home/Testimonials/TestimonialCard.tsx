import Image from "next/image";
import { Star } from "lucide-react";

interface TestimonialCardProps {
  image: string;
  name: string;
  role: string;
  review: string;
}

export default function TestimonialCard({
  image,
  name,
  role,
  review,
}: TestimonialCardProps) {
  return (
    <article className="rounded-2xl border border-gray-200 bg-white p-6 transition duration-300 hover:-translate-y-2 hover:shadow-xl">
      {/* Rating */}
      <div className="mb-5 flex gap-1 text-yellow-500">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star key={index} size={18} fill="currentColor" />
        ))}
      </div>

      {/* Review */}
      <p className="mb-6 text-gray-600 leading-7">
        "{review}"
      </p>

      {/* User */}
      <div className="flex items-center gap-4">
        <Image
          src={image}
          alt={name}
          width={56}
          height={56}
          className="rounded-full object-cover"
        />

        <div>
          <h4 className="font-semibold">{name}</h4>
          <p className="text-sm text-gray-500">{role}</p>
        </div>
      </div>
    </article>
  );
}