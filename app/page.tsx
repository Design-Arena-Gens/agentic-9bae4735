'use client';

import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import ProductCard from '@/components/ProductCard';
import { BookOpen, Search, Shield, Users } from 'lucide-react';
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import Link from 'next/link';

export default function Home() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const q = query(collection(db, 'products'), orderBy('createdAt', 'desc'), limit(8));
        const snapshot = await getDocs(q);
        const productData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setProducts(productData);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Welcome to EduSwap Somalia</h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            The first C2C marketplace for educational materials in Somalia. Buy and sell textbooks,
            school supplies, and educational electronics.
          </p>
          <div className="flex justify-center space-x-4">
            <Link href="/browse" className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Start Shopping
            </Link>
            <Link href="/sell" className="bg-primary-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-400 transition-colors">
              Sell Your Items
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose EduSwap?</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="font-semibold text-xl mb-2">Educational Focus</h3>
              <p className="text-gray-600">Dedicated to educational materials only</p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="font-semibold text-xl mb-2">Community Driven</h3>
              <p className="text-gray-600">Connect with students and educators</p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="font-semibold text-xl mb-2">Safe & Secure</h3>
              <p className="text-gray-600">Verified users and secure transactions</p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="font-semibold text-xl mb-2">Easy to Use</h3>
              <p className="text-gray-600">Find what you need quickly</p>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Listings */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">Recent Listings</h2>
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
          ) : products.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No listings yet. Be the first to list an item!</p>
              <Link href="/sell" className="btn-primary mt-4 inline-block">
                List Your First Item
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">Shop by Category</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Link href="/browse?category=textbooks" className="card hover:shadow-xl transition-shadow">
              <h3 className="text-xl font-semibold mb-2">Textbooks</h3>
              <p className="text-gray-600">Primary, secondary, and university textbooks</p>
            </Link>
            <Link href="/browse?category=supplies" className="card hover:shadow-xl transition-shadow">
              <h3 className="text-xl font-semibold mb-2">School Supplies</h3>
              <p className="text-gray-600">Notebooks, pens, backpacks, and more</p>
            </Link>
            <Link href="/browse?category=electronics" className="card hover:shadow-xl transition-shadow">
              <h3 className="text-xl font-semibold mb-2">Electronics</h3>
              <p className="text-gray-600">Calculators, tablets, and learning devices</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h4 className="font-semibold text-lg mb-4">EduSwap Somalia</h4>
              <p className="text-gray-400">Making education more accessible through community-driven marketplace</p>
            </div>
            <div>
              <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/browse">Browse</Link></li>
                <li><Link href="/sell">Sell</Link></li>
                <li><Link href="/about">About Us</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-lg mb-4">Categories</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/browse?category=textbooks">Textbooks</Link></li>
                <li><Link href="/browse?category=supplies">Supplies</Link></li>
                <li><Link href="/browse?category=electronics">Electronics</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-lg mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/help">Help Center</Link></li>
                <li><Link href="/safety">Safety Tips</Link></li>
                <li><Link href="/contact">Contact Us</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 EduSwap Somalia. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
