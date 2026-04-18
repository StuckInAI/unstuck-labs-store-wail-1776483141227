import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductDetail from '@/components/ProductDetail';
import { products } from '@/data/products';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id.toString() }));
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === parseInt(params.id));
  if (!product) notFound();

  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <ProductDetail product={product} />
      <Footer />
    </div>
  );
}
