"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import Product from "../product-details/productData";

const faqs = [
  {
    question: "How long does delivery take?",
    answer: "Usually within 3–5 business days.",
  },
  {
    question: "Can I return the product?",
    answer: "Yes, within 7 days of delivery.",
  },
  {
    question: "Is Cash on Delivery available?",
    answer: "Yes, COD is available in selected locations.",
  },
  {
    question: "How do I choose the right size?",
    answer: "Use the size chart available on the product page.",
  },
];

export default function ProductFAQ() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <section className="max-w-7xl mx-auto px-3 md:px-5 py-12">
      <h2 className="text-2xl font-semibold mb-8">
        Frequently Asked Questions
      </h2>

      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="rounded-xl border bg-white"
          >
            <button
              onClick={() =>
                setActive(active === index ? null : index)
              }
              className="flex w-full items-center justify-between p-5"
            >
              <span className="font-medium">
                {faq.question}
              </span>

              <ChevronDown
                className={`transition ${
                  active === index ? "rotate-180" : ""
                }`}
              />
            </button>

            {active === index && (
              <div className="px-5 pb-5 text-gray-600">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}