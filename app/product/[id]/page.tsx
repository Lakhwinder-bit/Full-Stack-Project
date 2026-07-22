import ProductDetails from "@/components/product-details/ProductDetails";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;

  return <ProductDetails id={id} />;
}