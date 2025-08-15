'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ShoppingCart, Search } from 'lucide-react';
import Link from 'next/link';

const Header = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    router.push(`/blog?search=${encodeURIComponent(searchQuery.trim())}`);
    setSearchQuery('');
  };

  return (
    <header className="bg-white text-black">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold">
          <img src="https://html.designingmedia.com/buyhost/assets/images/logo.png" className=" w-45 h-6" />
        </div>

        <nav className="hidden md:flex gap-6 text-sm font-medium">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <Link href="/about" className="hover:text-blue-600">About</Link>
          <button className="hover:text-blue-600">Pages</button>
          <Link href="/blog" className="hover:text-blue-600">Blog</Link>
          <Link href="/contact" className="hover:text-blue-600">Contact Us</Link>
        </nav>

        <div className="flex items-center space-x-4">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search blogs..."
              className="border px-3 py-1 rounded text-sm"
            />
            <button type="submit" className="absolute right-1 top-1/2 transform -translate-y-1/2 text-[#0E1F51]">
              <Search size={18} />
            </button>
          </form>

          <button className="text-sm font-medium text-[#0E1F51] hover:text-blue-600">Sign in</button>
          <div className="relative">
            <ShoppingCart className="w-5 h-5 text-[#0E1F51]" />
            <span className="absolute -top-2 -right-2 text-xs bg-blue-600 text-white rounded-full px-1">0</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

