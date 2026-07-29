"use client";

import { useState } from "react";
import {
  CreditCard,
  Smartphone,
  Wallet,
  Landmark,
  CheckCircle2,
} from "lucide-react";

const paymentMethods = [
  {
    id: "card",
    title: "Credit / Debit Card",
    subtitle: "Visa, Mastercard, RuPay",
    icon: CreditCard,
  },
  {
    id: "upi",
    title: "UPI Payment",
    subtitle: "Google Pay, PhonePe, Paytm",
    icon: Smartphone,
  },
  {
    id: "cod",
    title: "Cash on Delivery",
    subtitle: "Pay when your order arrives",
    icon: Wallet,
  },
  {
    id: "bank",
    title: "Net Banking",
    subtitle: "All major Indian banks",
    icon: Landmark,
  },
];

export default function PaymentSection() {
  const [selected, setSelected] = useState("card");

  return (
    <section className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-900">
          Payment Method
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Choose your preferred payment option.
        </p>
      </div>

      <div className="space-y-4">
        {paymentMethods.map((item) => {
          const Icon = item.icon;

          return (
            <div key={item.id}>
              <button
                onClick={() => setSelected(item.id)}
                className={`w-full rounded-2xl border p-5 text-left transition-all duration-300 ${
                  selected === item.id
                    ? "border-black bg-gray-50"
                    : "border-gray-200 hover:border-gray-400"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl ${
                        selected === item.id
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

                      <p className="text-sm text-gray-500">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  {selected === item.id && (
                    <CheckCircle2
                      className="text-green-500"
                      size={24}
                    />
                  )}
                </div>
              </button>

              {/* Card Details */}
              {selected === "card" && item.id === "card" && (
                <div className="mt-4 grid gap-4 rounded-2xl border border-gray-200 bg-gray-50 p-5 md:grid-cols-2">
                  <input
                    type="text"
                    placeholder="Card Number"
                    className="h-12 rounded-xl border border-gray-300 px-4 outline-none focus:border-black md:col-span-2"
                  />

                  <input
                    type="text"
                    placeholder="MM / YY"
                    className="h-12 rounded-xl border border-gray-300 px-4 outline-none focus:border-black"
                  />

                  <input
                    type="password"
                    placeholder="CVV"
                    className="h-12 rounded-xl border border-gray-300 px-4 outline-none focus:border-black"
                  />

                  <input
                    type="text"
                    placeholder="Card Holder Name"
                    className="h-12 rounded-xl border border-gray-300 px-4 outline-none focus:border-black md:col-span-2"
                  />
                </div>
              )}

              {/* UPI */}
              {selected === "upi" && item.id === "upi" && (
                <div className="mt-4 rounded-2xl border border-gray-200 bg-gray-50 p-5">
                  <input
                    type="text"
                    placeholder="Enter your UPI ID"
                    className="h-12 w-full rounded-xl border border-gray-300 px-4 outline-none focus:border-black"
                  />
                </div>
              )}

              {/* COD */}
              {selected === "cod" && item.id === "cod" && (
                <div className="mt-4 rounded-2xl border border-gray-200 bg-gray-50 p-5 text-sm text-gray-600">
                  You can pay with cash when your order is delivered.
                </div>
              )}

              {/* Net Banking */}
              {selected === "bank" && item.id === "bank" && (
                <div className="mt-4 rounded-2xl border border-gray-200 bg-gray-50 p-5">
                  <select className="h-12 w-full rounded-xl border border-gray-300 px-4 outline-none focus:border-black">
                    <option>Select Your Bank</option>
                    <option>State Bank of India</option>
                    <option>HDFC Bank</option>
                    <option>ICICI Bank</option>
                    <option>Axis Bank</option>
                  </select>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}