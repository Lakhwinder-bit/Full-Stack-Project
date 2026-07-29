import AddressSection from "@/components/checkOut/AddressSection";
import CheckoutHeader from "@/components/checkOut/checkOutHeader";
import ContactSection from "@/components/checkOut/ContactSection";
import DeliverySection from "@/components/checkOut/DeliverySection";
import OrderSummary from "@/components/checkOut/OrderSummary";
import PaymentSection from "@/components/checkOut/PaymentSection";


export default function CheckoutPage() {
  return (
    <main className="min-h-screen bg-[#f7f7f7] py-10">
      <div className="mx-auto max-w-7xl px-5">
        <CheckoutHeader />

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_420px]">
          {/* Left */}
          <div className="space-y-6">
            <ContactSection />

            <AddressSection />

            <DeliverySection />

            <PaymentSection />
          </div>

          {/* Right */}
          <div>
            <OrderSummary />
          </div>
        </div>
      </div>
    </main>
  );
}