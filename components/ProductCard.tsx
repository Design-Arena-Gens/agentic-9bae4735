'use client';

import Link from 'next/link';
import { MapPin, Clock } from 'lucide-react';

interface Product {
  id: string;
  title: string;
  price: number;
  image: string;
  location: string;
  condition: string;
  createdAt: string;
}

export default function ProductCard({ product }: { product: Product }) {
  const timeAgo = (date: string) => {
    const now = new Date();
    const created = new Date(date);
    const diff = Math.floor((now.getTime() - created.getTime()) / 1000);

    if (diff < 60) return 'Just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  };

  return (
    <Link href={`/product/${product.id}`}>
      <div className="card hover:shadow-xl transition-shadow cursor-pointer overflow-hidden">
        <div className="relative h-48 bg-gray-200 -mx-6 -mt-6 mb-4">
          {product.image ? (
            <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              No Image
            </div>
          )}
          <span className="absolute top-2 right-2 bg-white px-2 py-1 rounded text-sm font-semibold">
            {product.condition}
          </span>
        </div>
        <h3 className="font-semibold text-lg mb-2 line-clamp-2">{product.title}</h3>
        <p className="text-2xl font-bold text-primary-600 mb-2">${product.price}</p>
        <div className="flex items-center justify-between text-sm text-gray-600">
          <div className="flex items-center space-x-1">
            <MapPin className="w-4 h-4" />
            <span>{product.location}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="w-4 h-4" />
            <span>{timeAgo(product.createdAt)}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
