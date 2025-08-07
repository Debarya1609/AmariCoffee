'use client';

import { useState, useEffect } from 'react';
import { MapPin, Clock, Phone, Instagram, Coffee, Star, ArrowRight, Users, Award, Heart, ShoppingCart, Calendar } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function Home() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const featuredCoffees = [
    {
      name: "Signature Blend",
      description: "Rich, full-bodied with notes of chocolate and caramel",
      price: "₹180"
    },
    {
      name: "Darjeeling Gold",
      description: "Premium Darjeeling tea with muscatel flavor and golden liquor",
      price: "₹120"
    },
    {
      name: "Bengali Masala Chai",
      description: "Traditional spiced tea blend with cardamom, ginger, and cinnamon",
      price: "₹80"
    }
  ];

  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(/image.png)',
            transform: `translateY(${scrollY * 0.5}px)`,
          }}
        />
        <div className="absolute inset-0 bg-black/40" />
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-script mb-6 tracking-wide animate-fade-in">
            Amari Coffee
          </h1>
          <p className="text-lg md:text-xl mb-4 font-light opacity-80">
            কলকাতার হৃদয়ে ঐতিহ্যের স্বাদ
          </p>
          <p className="text-xl md:text-2xl mb-8 font-light opacity-90 max-w-2xl mx-auto leading-relaxed">
            Where Heritage Meets Hospitality in the Heart of Kolkata
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/menu" className="bg-amber-700 text-white px-8 py-4 rounded-full hover:bg-amber-800 transition-all duration-300 transform hover:scale-105 flex items-center justify-center">
              View Menu <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link href="/reservation" className="border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-stone-800 transition-all duration-300">
              Reserve a Table
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-light text-stone-800 mb-6">Our Story</h2>
              <p className="text-lg text-stone-600 mb-6 leading-relaxed">
                আমাদের গল্প শুরু হয়েছিল কলকাতার ঐতিহ্যবাহী আড্ডার সংস্কৃতি থেকে। At Amari Coffee, we celebrate 
                the timeless Bengali tradition of meaningful conversations over perfectly brewed coffee, 
                blending heritage recipes with contemporary flavors.
              </p>
              <p className="text-lg text-stone-600 mb-8 leading-relaxed">
                Located in the cultural heart of Newtown, we honor Kolkata's rich literary and artistic legacy 
                while serving coffee that brings people together, fostering the spirit of 'adda' that defines our city.
              </p>
              <div className="flex items-center space-x-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-700">5+</div>
                  <div className="text-sm text-stone-600">Years Serving</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-700">12</div>
                  <div className="text-sm text-stone-600">Heritage Blends</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-700">1000+</div>
                  <div className="text-sm text-stone-600">Happy Customers</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-stone-100 rounded-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-300">
                <Coffee className="h-16 w-16 text-amber-700 mb-4" />
                <h3 className="text-2xl font-semibold text-stone-800 mb-4">Premium Quality</h3>
                <p className="text-stone-600">
                  We source the finest Darjeeling tea leaves and coffee beans from local gardens, 
                  supporting Bengali farmers and ensuring authentic flavors in every cup.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light text-stone-800 mb-4">How We Serve You</h2>
            <p className="text-lg text-stone-600">Simple steps to enjoy our exceptional coffee experience</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="bg-amber-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-amber-200 transition-colors">
                <Coffee className="h-10 w-10 text-amber-700" />
              </div>
              <h3 className="text-2xl font-semibold text-stone-800 mb-4">Choose Your Blend</h3>
              <p className="text-stone-600 leading-relaxed">
                Explore our heritage collection of Darjeeling teas, traditional Bengali coffee blends, 
                and fusion creations that celebrate Kolkata's diverse palate.
              </p>
            </div>
            
            <div className="text-center group">
              <div className="bg-amber-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-amber-200 transition-colors">
                <Users className="h-10 w-10 text-amber-700" />
              </div>
              <h3 className="text-2xl font-semibold text-stone-800 mb-4">Join the Adda</h3>
              <p className="text-stone-600 leading-relaxed">
                Reserve your table for an authentic Bengali 'adda' experience. 
                Customize your drink and settle in for hours of meaningful conversation.
              </p>
            </div>
            
            <div className="text-center group">
              <div className="bg-amber-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-amber-200 transition-colors">
                <Heart className="h-10 w-10 text-amber-700" />
              </div>
              <h3 className="text-2xl font-semibold text-stone-800 mb-4">Enjoy & Connect</h3>
              <p className="text-stone-600 leading-relaxed">
                Immerse yourself in our heritage ambience while savoring perfectly crafted beverages. 
                Connect with fellow culture enthusiasts and become part of our extended family.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Coffee Section */}
      <section id="menu" className="py-20 bg-stone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light text-stone-800 mb-4">Featured Selections</h2>
            <p className="text-lg text-stone-600 max-w-2xl mx-auto">
              আমাদের বিশেষ সংগ্রহ - Discover our heritage collection of teas and coffees, 
              each blend telling a story of Kolkata's rich cultural tapestry.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {featuredCoffees.map((coffee, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 group">
                <div className="flex items-center mb-4">
                  <Star className="h-5 w-5 text-amber-500 fill-current" />
                  <Star className="h-5 w-5 text-amber-500 fill-current" />
                  <Star className="h-5 w-5 text-amber-500 fill-current" />
                  <Star className="h-5 w-5 text-amber-500 fill-current" />
                  <Star className="h-5 w-5 text-amber-500 fill-current" />
                </div>
                <h3 className="text-2xl font-semibold text-stone-800 mb-3 group-hover:text-amber-700 transition-colors">
                  {coffee.name}
                </h3>
                <p className="text-stone-600 mb-4 leading-relaxed">{coffee.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-amber-700">{coffee.price}</span>
                  <Link href="/reservation" className="bg-stone-800 text-white px-4 py-2 rounded-full hover:bg-amber-700 transition-colors">
                    Reserve Table
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link href="/menu" className="bg-amber-700 text-white px-8 py-4 rounded-full hover:bg-amber-800 transition-colors inline-flex items-center">
              Explore Full Menu <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Loyalty Program CTA */}
      <section className="py-20 bg-gradient-to-r from-amber-600 to-amber-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-white/20 p-4 rounded-full">
              <Award className="h-12 w-12 text-white" />
            </div>
          </div>
          <h2 className="text-4xl font-script text-white mb-4">Our Family</h2>
          <p className="text-xl text-amber-100 mb-2">Join Our Heritage Circle</p>
          <p className="text-xl text-amber-100 mb-8 max-w-2xl mx-auto">
            Become part of our extended family and enjoy exclusive cultural events, special tastings, 
            and complimentary treats on your special occasions!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-amber-700 px-8 py-4 rounded-full hover:bg-amber-50 transition-colors font-semibold">
              Join Heritage Circle
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-amber-700 transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light text-stone-800 mb-4">What Our Customers Say</h2>
            <p className="text-lg text-stone-600">আমাদের অতিথিদের ভালোবাসার কথা - Heartfelt words from our extended family</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Priya Chatterjee",
                role: "Literature Professor",
                text: "এই জায়গাটা সত্যিই কলকাতার আত্মা ধরে রেখেছে। আড্ডা আর চায়ের জন্য perfect জায়গা!",
                translation: "This place truly captures the soul of Kolkata. Perfect for adda and tea!",
                rating: 5,
                image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150"
              },
              {
                name: "Arjun Mukherjee",
                role: "Artist",
                text: "The heritage ambience combined with excellent Darjeeling tea makes this a must-visit spot for any culture lover.",
                rating: 5,
                image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150"
              },
              {
                name: "Shreya Das",
                role: "Cultural Enthusiast",
                text: "বাংলার ঐতিহ্য আর আধুনিকতার সুন্দর মেলবন্ধন। খুবই ভালো লাগলো এই experience!",
                translation: "Beautiful blend of Bengali tradition and modernity. Loved this experience!",
                rating: 5,
                image: "https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=150"
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-stone-50 p-8 rounded-2xl hover:shadow-lg transition-shadow duration-300">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-amber-500 fill-current" />
                  ))}
                </div>
                <p className="text-stone-700 mb-4 italic leading-relaxed font-medium">"{testimonial.text}"</p>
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
                    <p className="text-sm text-stone-600">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Food Preparation Feature */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Coffee preparation"
                className="rounded-2xl shadow-lg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-2xl"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-2xl font-semibold mb-2">Crafted with Care</h3>
                <p className="opacity-90">Every cup is prepared by our skilled baristas</p>
              </div>
            </div>
            
            <div>
              <h2 className="text-4xl font-light text-stone-800 mb-6">From Bean to Cup</h2>
              <p className="text-lg text-stone-600 mb-6 leading-relaxed">
                আমাদের দক্ষ চা-কারিগররা ঐতিহ্যবাহী পদ্ধতিতে প্রতিটি কাপ তৈরি করেন। Watch our master tea makers 
                and baristas craft each cup using time-honored techniques passed down through generations.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-amber-700 rounded-full mr-4"></div>
                  <span className="text-stone-700">Premium Darjeeling leaves sourced directly from gardens</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-amber-700 rounded-full mr-4"></div>
                  <span className="text-stone-700">Traditional brewing methods for authentic flavors</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-amber-700 rounded-full mr-4"></div>
                  <span className="text-stone-700">Heritage spice blends prepared fresh daily</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-amber-700 rounded-full mr-4"></div>
                  <span className="text-stone-700">Served with traditional Bengali sweets and snacks</span>
                </div>
              </div>
              <div className="mt-8">
                <Link href="/about" className="bg-amber-700 text-white px-6 py-3 rounded-full hover:bg-amber-800 transition-colors inline-flex items-center">
                  Learn Our Story <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hours & Location Section */}
      <section id="location" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl font-light text-stone-800 mb-8">Visit Us</h2>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <MapPin className="h-6 w-6 text-amber-700 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold text-stone-800 mb-2">Location</h3>
                    <p className="text-stone-600">
                      123 Rabindra Sarani<br />
                      Newtown, Kolkata 700156<br />
                      West Bengal, India
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <Clock className="h-6 w-6 text-amber-700 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold text-stone-800 mb-2">Opening Hours</h3>
                    <div className="text-stone-600 space-y-1">
                      <p>Monday - Friday: 6:30 AM - 4:00 PM</p>
                      <p>Saturday: 7:00 AM - 5:00 PM</p>
                      <p>Sunday: 8:00 AM - 4:00 PM</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <Phone className="h-6 w-6 text-amber-700 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold text-stone-800 mb-2">Contact</h3>
                    <p className="text-stone-600">
                      Phone: +91 98765 43210<br />
                      Email: hello@amaricoffee.in
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-stone-100 rounded-2xl p-8">
              <h3 className="text-2xl font-semibold text-stone-800 mb-6">Find Us on the Map</h3>
              <div className="bg-stone-200 rounded-xl h-64 flex items-center justify-center mb-6">
                <div className="text-center text-stone-600">
                  <MapPin className="h-12 w-12 mx-auto mb-4 text-amber-700" />
                  <p>Interactive map would be embedded here</p>
                  <p className="text-sm mt-2">123 Rabindra Sarani, Newtown, Kolkata</p>
                </div>
              </div>
              <Link href="/locations" className="w-full bg-amber-700 text-white px-6 py-3 rounded-full hover:bg-amber-800 transition-colors text-center block">
                View All Locations
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Reservation CTA */}
      <section className="py-16 bg-stone-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="text-center mb-8">
              <Calendar className="h-12 w-12 text-amber-700 mx-auto mb-4" />
              <h2 className="text-3xl font-light text-stone-800 mb-4">Reserve Your Table</h2>
              <p className="text-lg text-stone-600">
                আপনার আসন বুক করুন - Secure your spot for the perfect adda experience
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-4 mb-8">
              <div className="text-center p-4 bg-stone-50 rounded-lg">
                <Calendar className="h-8 w-8 text-amber-700 mx-auto mb-2" />
                <p className="font-semibold text-stone-800">Choose Date</p>
                <p className="text-sm text-stone-600">Select your preferred day</p>
              </div>
              <div className="text-center p-4 bg-stone-50 rounded-lg">
                <Clock className="h-8 w-8 text-amber-700 mx-auto mb-2" />
                <p className="font-semibold text-stone-800">Pick Time</p>
                <p className="text-sm text-stone-600">Available slots shown</p>
              </div>
              <div className="text-center p-4 bg-stone-50 rounded-lg">
                <Users className="h-8 w-8 text-amber-700 mx-auto mb-2" />
                <p className="font-semibold text-stone-800">Party Size</p>
                <p className="text-sm text-stone-600">Up to 8 guests</p>
              </div>
            </div>
            
            <div className="text-center">
              <Link href="/reservation" className="bg-amber-700 text-white px-8 py-4 rounded-full hover:bg-amber-800 transition-colors inline-flex items-center">
                Make Reservation <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-gradient-to-r from-stone-800 to-stone-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-script text-white mb-4">Stay in the Loop</h2>
          <p className="text-xl text-stone-300 mb-8 max-w-2xl mx-auto">
            আমাদের সাথে যুক্ত থাকুন - Get updates on cultural events, new blends, 
            and exclusive heritage experiences delivered to your inbox
          </p>
          <div className="flex flex-col sm:flex-row max-w-md mx-auto gap-4">
            <input 
              type="email" 
              placeholder="Enter your email address"
              className="flex-1 px-6 py-4 rounded-full border-0 focus:ring-2 focus:ring-amber-500 focus:outline-none"
            />
            <button className="bg-amber-700 text-white px-8 py-4 rounded-full hover:bg-amber-800 transition-colors font-semibold">
              Subscribe
            </button>
          </div>
          <p className="text-sm text-stone-400 mt-4">
            No spam, just great coffee content. Unsubscribe anytime.
          </p>
        </div>
      </section>

      {/* Instagram Section */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-light text-stone-800 mb-4">Follow Our Journey</h2>
            <p className="text-lg text-stone-600 mb-6">
              আমাদের Instagram এ follow করুন - Stay connected for daily inspiration, 
              cultural moments, and behind-the-scenes glimpses of our heritage café.
            </p>
            <a 
              href="#" 
              className="inline-flex items-center text-amber-700 hover:text-amber-800 font-semibold"
            >
              <Instagram className="h-5 w-5 mr-2" />
              @amaricoffeenewtown
            </a>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="aspect-square bg-stone-200 rounded-xl hover:scale-105 transition-transform duration-300 cursor-pointer">
                <div className="w-full h-full flex items-center justify-center text-stone-400">
                  <Instagram className="h-8 w-8" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}