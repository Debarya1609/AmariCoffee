'use client';

import { useState } from 'react';
import { Star, Plus, Filter } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const menuCategories = [
  { id: 'all', name: 'All Items' },
  { id: 'coffee', name: 'Coffee' },
  { id: 'food', name: 'Food' },
  { id: 'pastries', name: 'Pastries' },
  { id: 'beverages', name: 'Beverages' }
];

const menuItems = [
  {
    id: 1,
    name: "Heritage Coffee Blend",
    description: "Rich, full-bodied Bengali coffee with notes of jaggery and cardamom",
    price: 180,
    category: 'coffee',
    image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.8,
    popular: true
  },
  {
    id: 2,
    name: "Mishti Doi Cheesecake",
    description: "Traditional Bengali sweet transformed into modern dessert",
    price: 220,
    category: 'food',
    image: 'https://images.pexels.com/photos/1351238/pexels-photo-1351238.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.6,
    popular: true
  },
  {
    id: 3,
    name: "Sandesh Fusion Tart",
    description: "Traditional sandesh in a modern French tart shell",
    price: 150,
    category: 'pastries',
    image: 'https://images.pexels.com/photos/2135/food-france-morning-breakfast.jpg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.7,
    popular: false
  },
  {
    id: 4,
    name: "Darjeeling Gold Tea",
    description: "Premium muscatel Darjeeling with golden liquor",
    price: 120,
    category: 'coffee',
    image: 'https://images.pexels.com/photos/1251175/pexels-photo-1251175.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.9,
    popular: true
  },
  {
    id: 5,
    name: "Bengali Breakfast Platter",
    description: "Luchi, alur dom, and cholar dal with traditional sides",
    price: 280,
    category: 'food',
    image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.5,
    popular: false
  },
  {
    id: 6,
    name: "Masala Chai",
    description: "Traditional Bengali spiced tea with milk and jaggery",
    price: 80,
    category: 'beverages',
    image: 'https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.4,
    popular: false
  }
];

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [cart, setCart] = useState<{[key: number]: number}>({});

  const filteredItems = activeCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  const addToCart = (itemId: number) => {
    setCart(prev => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1
    }));
  };

  const getCartTotal = () => {
    return Object.entries(cart).reduce((total, [itemId, quantity]) => {
      const item = menuItems.find(item => item.id === parseInt(itemId));
      return total + (item ? item.price * quantity : 0);
    }, 0);
  };

  const getCartItemCount = () => {
    return Object.values(cart).reduce((total, quantity) => total + quantity, 0);
  };

  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar />
      
      {/* Header Section */}
      <section className="pt-20 pb-16 bg-gradient-to-r from-amber-50 to-stone-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-script text-stone-800 mb-4">Our Menu</h1>
          <p className="text-xl text-stone-600 max-w-2xl mx-auto">
            আমাদের ঐতিহ্যবাহী মেনু - Discover our heritage collection of Bengali delicacies, 
            premium teas, and fusion creations
          </p>
        </div>
      </section>

      {/* Category Filters */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {menuCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-full transition-all duration-300 ${
                  activeCategory === category.id
                    ? 'bg-amber-700 text-white shadow-lg'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="relative">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-48 object-cover"
                  />
                  {item.popular && (
                    <div className="absolute top-4 left-4 bg-amber-700 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Popular
                    </div>
                  )}
                </div>
                
                <div className="p-6">
                  <div className="flex items-center mb-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`h-4 w-4 ${
                            i < Math.floor(item.rating) 
                              ? 'text-amber-500 fill-current' 
                              : 'text-gray-300'
                          }`} 
                        />
                      ))}
                    </div>
                    <span className="ml-2 text-sm text-stone-600">({item.rating})</span>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-stone-800 mb-2">{item.name}</h3>
                  <p className="text-stone-600 mb-4 text-sm leading-relaxed">{item.description}</p>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-amber-700">₹{item.price}</span>
                    <button 
                      onClick={() => addToCart(item.id)}
                      className="bg-stone-800 text-white px-4 py-2 rounded-full hover:bg-amber-700 transition-colors flex items-center"
                    >
                      <Plus className="h-4 w-4 mr-1" />
                      Reserve Table
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Order Now CTA */}
      <section className="py-16 bg-amber-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-script text-white mb-4">Ready to Order?</h2>
          <p className="text-xl text-amber-100 mb-8">
            {getCartItemCount() > 0 
              ? `You have ${getCartItemCount()} items in your cart (Total: ₹${getCartTotal()})`
              : 'Start building your perfect order today'
            }
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-amber-700 px-8 py-4 rounded-full hover:bg-amber-50 transition-colors font-semibold">
              {getCartItemCount() > 0 ? 'Reserve Table & Order' : 'Reserve Your Table'}
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-amber-700 transition-colors">
              Call for Takeaway
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-stone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-light text-stone-800 mb-4">What Our Customers Say</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Soumi Mukherjee",
                text: "সেরা বাঙালি খাবার আর চা! The heritage blend is absolutely perfect.",
                rating: 5
              },
              {
                name: "Subhas Sen",
                text: "Amazing Bengali fusion food and atmosphere. The mishti doi cheesecake is a must-try!",
                rating: 5
              },
              {
                name: "Shreemoi Guho",
                text: "Great service and authentic flavors. I come here every evening for my tea and adda fix.",
                rating: 5
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-lg">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-amber-500 fill-current" />
                  ))}
                </div>
                <p className="text-stone-600 mb-4 italic">"{testimonial.text}"</p>
                <p className="font-semibold text-stone-800">- {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}