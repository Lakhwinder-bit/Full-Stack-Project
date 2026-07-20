import Image from "next/image";

interface CategoryCardProps {
  image: string;
  categoryName: string;
  count: number;
}

export default function CategoryCard({
  image,
  categoryName,
  count,
}: CategoryCardProps) {
  return (
    <div className="w-full">
      <div className="group relative overflow-hidden rounded-xl">
        <div className="relative h-[350px]">
          <Image
            src={image}
            alt={categoryName}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>

        <div className="absolute inset-0 bg-black/30" />

        <div className="absolute bottom-5 left-5 text-white">
          <h3 className="text-2xl font-bold">{categoryName}</h3>
          <p className="text-sm">{count} Items</p>
        </div>
      </div>
    </div>
  );
}