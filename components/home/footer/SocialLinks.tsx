import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";

export default function SocialLinks() {
  return (
    <div className="mt-6 flex gap-4">
      <Link
        href="#"
        className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-700 transition hover:bg-white hover:text-black"
      >
        <FaFacebookF size={18} />
      </Link>

      <Link
        href="#"
        className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-700 transition hover:bg-white hover:text-black"
      >
        <FaInstagram size={18} />
      </Link>

      <Link
        href="#"
        className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-700 transition hover:bg-white hover:text-black"
      >
        <FaXTwitter size={18} />
      </Link>

      <Link
        href="#"
        className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-700 transition hover:bg-white hover:text-black"
      >
        <FaYoutube size={18} />
      </Link>
    </div>
  );
}