'use client';

import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { BookOpen, Search, Plus, User, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2">
            <BookOpen className="w-8 h-8 text-primary-600" />
            <span className="text-xl font-bold text-primary-600">EduSwap Somalia</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/browse" className="flex items-center space-x-1 text-gray-700 hover:text-primary-600">
              <Search className="w-5 h-5" />
              <span>Browse</span>
            </Link>
            {user ? (
              <>
                <Link href="/sell" className="flex items-center space-x-1 text-gray-700 hover:text-primary-600">
                  <Plus className="w-5 h-5" />
                  <span>Sell</span>
                </Link>
                <Link href="/profile" className="flex items-center space-x-1 text-gray-700 hover:text-primary-600">
                  <User className="w-5 h-5" />
                  <span>Profile</span>
                </Link>
                <button onClick={logout} className="flex items-center space-x-1 text-gray-700 hover:text-primary-600">
                  <LogOut className="w-5 h-5" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="text-gray-700 hover:text-primary-600">Login</Link>
                <Link href="/signup" className="btn-primary">Sign Up</Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            <Link href="/browse" className="block text-gray-700 hover:text-primary-600">Browse</Link>
            {user ? (
              <>
                <Link href="/sell" className="block text-gray-700 hover:text-primary-600">Sell</Link>
                <Link href="/profile" className="block text-gray-700 hover:text-primary-600">Profile</Link>
                <button onClick={logout} className="block text-gray-700 hover:text-primary-600">Logout</button>
              </>
            ) : (
              <>
                <Link href="/login" className="block text-gray-700 hover:text-primary-600">Login</Link>
                <Link href="/signup" className="block text-gray-700 hover:text-primary-600">Sign Up</Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
