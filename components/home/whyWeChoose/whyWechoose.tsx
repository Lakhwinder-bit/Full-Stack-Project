"use client";

import {
  Truck,
  ShieldCheck,
  RefreshCcw,
  Headphones,
} from "lucide-react";

import FeatureCard from "./FeatureCard";

export default function WhyChooseUs() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4">
        {/* Heading */}
        <div className="mb-14 text-center">
          <p className="text-sm font-medium uppercase tracking-[4px] text-gray-500">
            Why Choose Us
          </p>

          <h2 className="mt-3 text-4xl font-bold">
            Premium Shopping Experience
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-500">
            We provide quality products with fast delivery,
            secure payments, and excellent customer support.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <FeatureCard
            icon={<Truck size={30} />}
            title="Free Shipping"
            description="Free delivery on all orders above ₹999."
          />

          <FeatureCard
            icon={<ShieldCheck size={30} />}
            title="Secure Payment"
            description="100% secure checkout with trusted payment methods."
          />

          <FeatureCard
            icon={<RefreshCcw size={30} />}
            title="Easy Returns"
            description="Hassle-free returns within 30 days."
          />

          <FeatureCard
            icon={<Headphones size={30} />}
            title="24/7 Support"
            description="Our team is always ready to help you."
          />
        </div>
      </div>
    </section>
  );
}