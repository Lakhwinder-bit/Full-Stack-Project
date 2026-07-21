import { ShieldCheck, Truck, RotateCcw, CreditCard } from "lucide-react";

const shippingFeatures = [
  {
    icon: Truck,
    title: "Free Shipping",
    description: "Free shipping on orders over ₹1500.",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    description: "7-day hassle-free return policy.",
  },
  {
    icon: CreditCard,
    title: "Secure Payment",
    description: "100% secure online payment.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Guarantee",
    description: "Premium quality products.",
  },
];

export default function ShippingInfo() {
  return (
    <section className="max-w-7xl mx-auto px-3 md:px-5 py-12">
      <h2 className="text-2xl font-semibold mb-8">
        Shipping & Returns
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {shippingFeatures.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border bg-white p-6 text-center"
            >
              <Icon className="mx-auto mb-4 h-10 w-10" />

              <h3 className="font-semibold">
                {item.title}
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}