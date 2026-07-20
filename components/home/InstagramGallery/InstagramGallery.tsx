import GalleryCard from "./GalleryCard";

const galleryImages = [
  "/images/girl.png",
  "/images/gym-black 1.png",
  "/images/gym-green 1.png",
  "/images/gym-white 1.png",
  "/images/hero.png",
  "/images/kid-bg.png",
  "/images/red.webp",
  "/images/whitelower.png",
];

export default function InstagramGallery() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4">
        {/* Heading */}
        <div className="mb-14 text-center">
          <span className="text-sm font-semibold uppercase tracking-[3px] text-gray-500">
            Instagram
          </span>

          <h2 className="mt-3 text-4xl font-bold">
            Follow Us On Instagram
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-500">
            Discover our latest collections, behind-the-scenes moments,
            and styling inspiration from our community.
          </p>
        </div>

        {/* Gallery */}
        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {galleryImages.map((image) => (
            <GalleryCard
              key={image}
              image={image}
            />
          ))}
        </div>

        {/* Button */}
        <div className="mt-12 flex justify-center">
          <button className="rounded-full bg-black px-8 py-3 text-white transition hover:bg-neutral-800">
            Follow @UrbanThread
          </button>
        </div>
      </div>
    </section>
  );
}