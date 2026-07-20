import Link from "next/link";
import FooterColumn from "./FooterColumn";
import Newsletter from "./Newsletter";
import SocialLinks from "./SocialLinks";

const shopLinks = [
  { name: "Men", href: "#" },
  { name: "Women", href: "#" },
  { name: "Accessories", href: "#" },
  { name: "New Arrivals", href: "#" },
];

const companyLinks = [
  { name: "About Us", href: "#" },
  { name: "Contact", href: "#" },
  { name: "Careers", href: "#" },
  { name: "Blog", href: "#" },
];

const supportLinks = [
  { name: "Help Center", href: "#" },
  { name: "Shipping", href: "#" },
  { name: "Returns", href: "#" },
  { name: "Privacy Policy", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto max-w-7xl px-4 py-20">
        <div className="grid gap-12 lg:grid-cols-5">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="text-3xl font-bold"
            >
              UrbanThread
            </Link>

            <p className="mt-5 text-gray-400 leading-7">
              Premium fashion for modern lifestyles.
              Discover timeless collections designed
              for comfort, quality, and style.
            </p>

            <SocialLinks />
          </div>

          <FooterColumn
            title="Shop"
            links={shopLinks}
          />

          <FooterColumn
            title="Company"
            links={companyLinks}
          />

          <FooterColumn
            title="Support"
            links={supportLinks}
          />

          <Newsletter />
        </div>

        <div className="mt-16 border-t border-gray-800 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-gray-500">
              © 2026 UrbanThread. All rights reserved.
            </p>

            <div className="flex gap-6 text-sm text-gray-500">
              <Link href="#">
                Terms & Conditions
              </Link>

              <Link href="#">
                Privacy Policy
              </Link>

              <Link href="#">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}