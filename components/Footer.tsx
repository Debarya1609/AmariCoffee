'use client';

import Link from 'next/link';
import { Coffee, Instagram, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-stone-800 text-white py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center mb-4">
              <Coffee className="h-8 w-8 text-amber-500 mr-2" />
              <span className="text-xl font-script">Amari Coffee</span>
            </div>
            <p className="text-stone-300 mb-4">
              কলকাতার হৃদয়ে ঐতিহ্যের স্বাদ - Celebrating Bengali heritage through exceptional coffee and tea experiences since 2019.
            </p>
            <div className="flex space-x-4">
              <Instagram className="h-6 w-6 text-stone-400 hover:text-amber-500 cursor-pointer transition-colors" />
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-stone-300">
              <li><Link href="/" className="hover:text-amber-500 transition-colors">Home</Link></li>
              <li><Link href="/menu" className="hover:text-amber-500 transition-colors">Menu</Link></li>
              <li><Link href="/gallery" className="hover:text-amber-500 transition-colors">Gallery</Link></li>
              <li><Link href="/reservation" className="hover:text-amber-500 transition-colors">Reservations</Link></li>
              <li><Link href="/about" className="hover:text-amber-500 transition-colors">About Us</Link></li>
            </ul>
          </div>
          
          {/* Locations */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Locations</h3>
            <ul className="space-y-2 text-stone-300">
              <li><Link href="/locations" className="hover:text-amber-500 transition-colors">Newtown</Link></li>
              <li><Link href="/locations" className="hover:text-amber-500 transition-colors">Salt Lake</Link></li>
              <li><Link href="/locations" className="hover:text-amber-500 transition-colors">Park Street</Link></li>
              <li><Link href="/locations" className="hover:text-amber-500 transition-colors">View All Locations</Link></li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <div className="text-stone-300 space-y-3">
              <div className="flex items-center">
                  <span className="text-sm">123 Rabindra Sarani, Newtown, Kolkata</span>
                <span className="text-sm">123 King Street, Newtown NSW</span>
              </div>
              <div className="flex items-center">
                  <span className="text-sm">+91 98765 43210</span>
                <span className="text-sm">(02) 9555 0123</span>
              </div>
              <div className="flex items-center">
                  <span className="text-sm">hello@amaricoffee.in</span>
                <span className="text-sm">hello@amaricoffee.com.au</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-stone-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-stone-400 text-sm">
              &copy; 2024 Amari Coffee. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy" className="text-stone-400 hover:text-amber-500 text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-stone-400 hover:text-amber-500 text-sm transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}