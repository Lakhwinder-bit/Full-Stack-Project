import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbProps {
  title: string;
}

export default function Breadcrumb({ title }: BreadcrumbProps) {
  return (
    <section className="bg-[#fff7ed]">
      <div className="mx-auto max-w-7xl px-3 pt-5 md:px-5">
        <nav className="flex items-center gap-2 text-sm text-gray-500">
          <Link
            href="/"
            className="transition hover:text-black"
          >
            Home
          </Link>

          <ChevronRight className="h-4 w-4" />

          <Link
            href="/products"
            className="transition hover:text-black"
          >
            Products
          </Link>

          <ChevronRight className="h-4 w-4" />

          <span className="font-medium text-black truncate">
            {title}
          </span>
        </nav>
      </div>
    </section>
  );
}