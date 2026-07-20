import Image from "next/image";
import  {ImageDown} from "lucide-react";

interface GalleryCardProps {
  image: string;
}

export default function GalleryCard({
  image,
}: GalleryCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl">
      <div className="relative h-72 w-full">
        <Image
          src={image}
          alt="Instagram Post"
          fill
          className="object-cover transition duration-500 group-hover:scale-110"
        />
      </div>

      <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition duration-300 group-hover:opacity-100">
        <ImageDown
          size={40}
          className="text-white"
        />
      </div>
    </div>
  );
}