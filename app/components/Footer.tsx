import { FaFacebookF, FaXTwitter, FaLinkedinIn } from 'react-icons/fa6';
import { Menu, X, ShoppingCart, MapPin, Phone, Mail } from 'lucide-react'
import Image from 'next/image';
import logo from "../../public/footer-logo.png";

const Footer = () => {
  return (
    <footer className="bg-[#001B3A] text-white pt-16 pb-8 px-6 relative overflow-hidden">
    
      <div className="absolute top-0 left-0 w-full h-8 bg-[#1863FF] -translate-y-1 rotate-1 origin-top-left"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 z-10 relative">
      
        <div>
          <h4 className="font-semibold text-lg mb-4">Our Services</h4>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li>Shared Hosting</li>
            <li>Reseller Hosting</li>
            <li>Virtual Private Servers</li>
            <li>Dedicated Hosting</li>
            <li>Domain Registration</li>
          </ul>
        </div>

       
        <div>
          <h4 className="font-semibold text-lg mb-4">About Us</h4>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li>Blogs</li>
            <li>About Us</li>
            <li>FAQ</li>
            <li>Pricing Plan</li>
          </ul>
        </div>

      
        <div>
          <h4 className="font-semibold text-lg mb-4">Community</h4>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li>Knowledge Base</li>
            <li>Privacy Policy</li>
            <li>Acceptable Use Policy</li>
            <li>News</li>
          </ul>
        </div>

      
        <div>
          <h4 className="font-semibold text-lg mb-4">Mailing Address</h4>
          <ul className="space-y-3 text-gray-300 text-sm">
            <li className="flex items-start gap-2">
              <MapPin size={16} />
              <span>121 King Street, Melbourne Victoria 3000 Australia</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} />
              <span>+61 3 8376 6284</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} />
              <span>info@buyhost.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-12 border-t border-[#00325E] pt-6 flex flex-col lg:flex-row items-center justify-between max-w-7xl mx-auto gap-6 text-sm text-gray-400">
        <div className="flex items-center gap-2">
          <Image src={logo} alt="Buyhost Logo" className="h-3" />
          <span>| Copyright 2024 DesigningMedia. All Rights Reserved</span>
        </div>

       
        <div className="flex gap-3">
          <a href="#" className="w-8 h-8 flex items-center justify-center border border-white text-white hover:bg-white hover:text-[#1863FF] transition rounded">
            <FaFacebookF size={14} />
          </a>
          <a href="#" className="w-8 h-8 flex items-center justify-center border border-white text-white hover:bg-white hover:text-[#1863FF] transition rounded">
            <FaXTwitter size={14} />
          </a>
          <a href="#" className="w-8 h-8 flex items-center justify-center border border-white text-white hover:bg-white hover:text-[#1863FF] transition rounded">
            <FaLinkedinIn size={14} />
          </a>
        </div>
      </div>

     
      <div className="fixed bottom-20 right-6">
        <button className="w-12 h-12 bg-[#1863FF] text-white rounded shadow hover:bg-[#004CCC] transition">
          ↑
        </button>
      </div>
    </footer>
  )
}

export default Footer