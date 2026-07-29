"use client";

import { useState } from "react";
import {
  Truck,
  Zap,
  Store,
  CheckCircle2,
} from "lucide-react";

const deliveryOptions = [
  {
    id: "standard",
    title: "Standard Delivery",
    description: "Delivered in 4–6 business days",
    price: "Free",
    icon: Truck,
  },
  {
    id: "express",
    title: "Express Delivery",
    description: "Delivered in 1–2 business days",
    price: "₹199",
    icon: Zap,
  },
  {
    id: "pickup",
    title: "Store Pickup",
    description: "Ready for pickup today",
    price: "Free",
    icon: Store,
  },
];

export default function DeliverySection() {
  const [selected, setSelected] = useState("standard");

  return (
    <section className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-900">
          Delivery Method
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Choose how you'd like to receive your order.
        </p>
      </div>

      <div className="space-y-4">
        {deliveryOptions.map((item) => {
          const Icon = item.icon;

          const active = selected === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setSelected(item.id)}
              className={`w-full rounded-2xl border p-5 text-left transition-all duration-300 ${
                active
                  ? "border-black bg-gray-50"
                  : "border-gray-200 hover:border-gray-400"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${
                      active
                        ? "bg-black text-white"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    <Icon size={24} />
                  </div>

                  <div>
                    <h3 className="font-semibold">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className="font-semibold">
                    {item.price}
                  </span>

                  {active && (
                    <CheckCircle2
                      className="text-green-500"
                      size={24}
                    />
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}