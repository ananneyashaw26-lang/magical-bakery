import { products } from '@/data/products';
import ProductDetailClient from '@/components/ProductDetailClient';
import Link from 'next/link';

export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);
  if (!product) {
    return {
      title: 'Dessert Not Found — Magical Bakery',
      description: 'This magical creation seems to have disappeared.',
    };
  }

  return {
    title: `${product.name} — Magical Bakery`,
    description: product.description,
    openGraph: {
      title: `${product.name} — Magical Bakery`,
      description: product.description,
      images: [
        {
          url: product.image,
          alt: product.name,
        },
      ],
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center px-4">
        <div className="text-center">
          <span className="text-6xl block mb-4">🔍</span>
          <h1 className="text-2xl font-bold text-vanilla mb-2">Dessert Not Found</h1>
          <p className="text-vanilla/40 mb-6 font-medium">This magical creation seems to have disappeared.</p>
          <Link href="/shop">
            <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-strawberry to-neon-purple text-white font-medium text-sm cursor-pointer hover:opacity-90 active:scale-95 transition-all">
              Back to Shop
            </button>
          </Link>
        </div>
      </div>
    );
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return <ProductDetailClient product={product} relatedProducts={relatedProducts} />;
}
