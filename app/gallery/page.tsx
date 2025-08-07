'use client';

import { useState, useEffect } from 'react';
import { Camera, Play, Heart, Star, MapPin, Clock, Users, Award } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const galleryCategories = [
  { id: 'all', name: 'All' },
  { id: 'ambience', name: 'Ambience' },
  { id: 'food', name: 'Food & Coffee' },
  { id: 'events', name: 'Events' },
  { id: 'heritage', name: 'Heritage' }
];

const galleryItems = [
  {
    id: 1,
    type: 'image',
    category: 'ambience',
    title: 'Traditional Bengali Courtyard',
    description: 'Our heritage courtyard with traditional terracotta tiles',
    image: 'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: true
  },
  {
    id: 2,
    type: 'video',
    category: 'food',
    title: 'Brewing the Perfect Darjeeling Tea',
    description: 'Watch our master tea maker craft the perfect cup',
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
    videoUrl: '#'
  },
  {
    id: 3,
    type: 'image',
    category: 'heritage',
    title: 'Colonial Architecture Details',
    description: 'Beautiful colonial-era architectural elements',
    image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 4,
    type: 'image',
    category: 'food',
    title: 'Bengali Sweets & Coffee',
    description: 'Traditional mishti doi with our signature coffee',
    image: 'https://images.pexels.com/photos/1351238/pexels-photo-1351238.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: true
  },
  {
    id: 5,
    type: 'image',
    category: 'events',
    title: 'Rabindra Jayanti Celebration',
    description: 'Cultural evening celebrating Tagore\'s legacy',
    image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 6,
    type: 'video',
    category: 'ambience',
    title: 'Evening Adda Sessions',
    description: 'The heart of Bengali culture - evening conversations',
    image: 'https://images.pexels.com/photos/1251175/pexels-photo-1251175.jpeg?auto=compress&cs=tinysrgb&w=800',
    videoUrl: '#'
  },
  {
    id: 7,
    type: 'image',
    category: 'heritage',
    title: 'Vintage Coffee Roasting',
    description: 'Traditional roasting methods passed down generations',
    image: 'https://images.pexels.com/photos/2135/food-france-morning-breakfast.jpg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 8,
    type: 'image',
    category: 'ambience',
    title: 'Monsoon Evenings',
    description: 'Cozy interiors during Kolkata\'s beautiful monsoons',
    image: 'https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: true
  }
];

const testimonials = [
  {
    name: "Priya Chatterjee",
    text: "এই জায়গাটা সত্যিই কলকাতার আত্মা ধরে রেখেছে। কফি আর আড্ডার জন্য perfect!",
    translation: "This place truly captures the soul of Kolkata. Perfect for coffee and adda!",
    rating: 5,
    image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150"
  },
  {
    name: "Arjun Mukherjee",
    text: "The heritage ambience combined with excellent coffee makes this a must-visit spot in Newtown.",
    rating: 5,
    image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150"
  },
  {
    name: "Shreya Das",
    text: "বাংলার ঐতিহ্য আর আধুনিকতার সুন্দর মেলবন্ধন। খুবই ভালো লাগলো!",
    translation: "Beautiful blend of Bengali tradition and modernity. Loved it!",
    rating: 5,
    image: "https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=150"
  }
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState<any>(null);

  const filteredItems = activeCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=1200)',
          }}
        />
        <div className="absolute inset-0 bg-black/40" />
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-6xl md:text-8xl font-script mb-6 tracking-wide animate-fade-in">
            Our gallery
          </h1>
          
          <p className="text-lg md:text-xl mb-8 font-light opacity-80 max-w-2xl mx-auto leading-relaxed">
            Experience the warmth, heritage, and vibrant culture of Kolkata through our lens
          </p>
          <button className="bg-amber-700 text-white px-8 py-4 rounded-full hover:bg-amber-800 transition-all duration-300 transform hover:scale-105">
            Explore Our Story
          </button>
        </div>
      </section>

      {/* Category Filters */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {galleryCategories.map((category) => (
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

      {/* Gallery Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div 
                key={item.id} 
                className={`relative group cursor-pointer overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 ${
                  item.featured ? 'md:col-span-2 md:row-span-2' : ''
                }`}
                onClick={() => setSelectedImage(item)}
              >
                <div className={`relative ${item.featured ? 'h-96 md:h-full' : 'h-64'}`}>
                  <img 
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Video Play Button */}
                  {item.type === 'video' && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="bg-white/20 backdrop-blur-sm rounded-full p-4 group-hover:bg-amber-700/80 transition-colors duration-300">
                        <Play className="h-8 w-8 text-white" />
                      </div>
                    </div>
                  )}
                  
                  {/* Content Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm opacity-90">{item.description}</p>
                  </div>
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 bg-amber-700 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {galleryCategories.find(cat => cat.id === item.category)?.name}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Heritage Story Section */}
      <section className="py-20 bg-gradient-to-r from-amber-50 to-orange-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-script text-stone-800 mb-4">আমাদের ঐতিহ্য</h2>
            <p className="text-xl text-stone-600 mb-2">Our Heritage</p>
            <p className="text-lg text-stone-600 max-w-3xl mx-auto">
              Rooted in the rich cultural tapestry of Kolkata, Amari Coffee celebrates the city's love for 
              intellectual conversations, artistic expression, and the timeless tradition of 'adda'
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <Award className="h-12 w-12 text-amber-700 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-stone-800 mb-3">Cultural Heritage</h3>
                <p className="text-stone-600">
                  Celebrating Kolkata's rich literary and artistic traditions in every corner of our space
                </p>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <Heart className="h-12 w-12 text-amber-700 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-stone-800 mb-3">Warm Hospitality</h3>
                <p className="text-stone-600">
                  Bengali 'atithi' culture - treating every guest as family with warmth and respect
                </p>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <Users className="h-12 w-12 text-amber-700 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-stone-800 mb-3">Adda Tradition</h3>
                <p className="text-stone-600">
                  The heart of Bengali culture - meaningful conversations over endless cups of tea and coffee
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Virtual Tour CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-amber-600 to-orange-600 rounded-2xl p-12 text-white">
            <Camera className="h-16 w-16 mx-auto mb-6 opacity-90" />
            <h2 className="text-4xl font-script mb-4">Virtual Tour</h2>
            <p className="text-xl mb-8 opacity-90">
              Take a 360° virtual tour of our heritage space and experience the ambience from anywhere
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-amber-700 px-8 py-4 rounded-full hover:bg-amber-50 transition-colors font-semibold">
                Start Virtual Tour
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-amber-700 transition-colors">
                Download Brochure
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-script text-stone-800 mb-4">আমাদের অতিথিদের কথা</h2>
            <p className="text-xl text-stone-600 mb-2">What Our Guests Say</p>
            <p className="text-lg text-stone-600">Heartfelt words from our extended family</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-amber-500 fill-current" />
                  ))}
                </div>
                <p className="text-stone-700 mb-4 italic leading-relaxed font-medium">
                  "{testimonial.text}"
                </p>
                {testimonial.translation && (
                  <p className="text-stone-600 mb-4 text-sm italic">
                    {testimonial.translation}
                  </p>
                )}
                <div className="flex items-center">
                  <img 
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <p className="font-semibold text-stone-800">{testimonial.name}</p>
                    <p className="text-sm text-stone-600">Valued Guest</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visit Us CTA */}
      <section className="py-16 bg-gradient-to-r from-stone-800 to-stone-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-script text-white mb-4">আসুন, আমাদের সাথে যুক্ত হন</h2>
          <p className="text-xl text-stone-300 mb-2">Come, Join Our Family</p>
          <p className="text-lg text-stone-300 mb-8 max-w-2xl mx-auto">
            Experience the warmth of Bengali hospitality and the rich flavors of our heritage coffee
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-amber-700 text-white px-8 py-4 rounded-full hover:bg-amber-800 transition-colors font-semibold flex items-center justify-center">
              <MapPin className="h-5 w-5 mr-2" />
              Visit Our Café
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-stone-800 transition-colors flex items-center justify-center">
              <Clock className="h-5 w-5 mr-2" />
              Reserve Table
            </button>
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={() => setSelectedImage(null)}>
          <div className="relative max-w-4xl max-h-full">
            <img 
              src={selectedImage.image}
              alt={selectedImage.title}
              className="max-w-full max-h-full object-contain rounded-lg"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white rounded-b-lg">
              <h3 className="text-2xl font-semibold mb-2">{selectedImage.title}</h3>
              <p className="opacity-90">{selectedImage.description}</p>
            </div>
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 bg-black/50 text-white rounded-full p-2 hover:bg-black/70 transition-colors"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}