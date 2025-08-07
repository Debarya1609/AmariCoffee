'use client';

import { MapPin, Phone, Clock, Mail, Navigation } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const locations = [
  {
    id: 1,
    name: "Amari Coffee Newtown",
    address: "123 King Street, Newtown NSW 2042",
    phone: "(02) 9555 0123",
    email: "newtown@amaricoffee.com.au",
    hours: {
      weekdays: "6:30 AM - 4:00 PM",
      saturday: "7:00 AM - 5:00 PM",
      sunday: "8:00 AM - 4:00 PM"
    },
    features: ["WiFi", "Outdoor Seating", "Takeaway", "Dine-in", "Coffee Cupping"],
    image: "https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 2,
    name: "Amari Coffee Surry Hills",
    address: "456 Crown Street, Surry Hills NSW 2010",
    phone: "(02) 9555 0124",
    email: "surryhills@amaricoffee.com.au",
    hours: {
      weekdays: "7:00 AM - 3:30 PM",
      saturday: "7:30 AM - 4:30 PM",
      sunday: "8:30 AM - 3:30 PM"
    },
    features: ["WiFi", "Meeting Rooms", "Takeaway", "Dine-in", "Private Events"],
    image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 3,
    name: "Amari Coffee Bondi",
    address: "789 Campbell Parade, Bondi Beach NSW 2026",
    phone: "(02) 9555 0125",
    email: "bondi@amaricoffee.com.au",
    hours: {
      weekdays: "6:00 AM - 5:00 PM",
      saturday: "6:00 AM - 6:00 PM",
      sunday: "7:00 AM - 5:00 PM"
    },
    features: ["WiFi", "Beach Views", "Takeaway", "Dine-in", "Smoothie Bar"],
    image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600"
  }
];

export default function LocationsPage() {
  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-r from-amber-50 to-stone-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-script text-stone-800 mb-4">Our Locations</h1>
          <p className="text-xl text-stone-600 max-w-3xl mx-auto">
            Find your nearest Amari Coffee and discover exceptional coffee experiences across Sydney
          </p>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-light text-stone-800 mb-4">Find Us on the Map</h2>
            <p className="text-lg text-stone-600">All our locations at a glance</p>
          </div>
          
          <div className="bg-stone-100 rounded-2xl h-96 flex items-center justify-center">
            <div className="text-center text-stone-600">
              <MapPin className="h-16 w-16 mx-auto mb-4 text-amber-700" />
              <h3 className="text-2xl font-semibold text-stone-800 mb-2">Interactive Map</h3>
              <p className="mb-4">Explore all our locations with an interactive map</p>
              <p className="text-sm">Map integration would be embedded here</p>
              <div className="mt-6 space-y-2">
                {locations.map((location) => (
                  <div key={location.id} className="flex items-center justify-center text-sm">
                    <div className="w-3 h-3 bg-amber-700 rounded-full mr-2"></div>
                    <span>{location.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Locations List */}
      <section className="py-16 bg-stone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {locations.map((location) => (
              <div key={location.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="md:flex">
                  <div className="md:w-1/3">
                    <img 
                      src={location.image}
                      alt={location.name}
                      className="w-full h-64 md:h-full object-cover"
                    />
                  </div>
                  
                  <div className="md:w-2/3 p-8">
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <h3 className="text-2xl font-semibold text-stone-800 mb-2">{location.name}</h3>
                        <div className="flex items-start text-stone-600 mb-2">
                          <MapPin className="h-5 w-5 mr-2 mt-0.5 text-amber-700" />
                          <span>{location.address}</span>
                        </div>
                      </div>
                      <button className="bg-amber-700 text-white px-4 py-2 rounded-full hover:bg-amber-800 transition-colors flex items-center">
                        <Navigation className="h-4 w-4 mr-2" />
                        Get Directions
                      </button>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <h4 className="font-semibold text-stone-800 mb-3 flex items-center">
                          <Clock className="h-5 w-5 mr-2 text-amber-700" />
                          Opening Hours
                        </h4>
                        <div className="text-stone-600 space-y-1">
                          <p>Monday - Friday: {location.hours.weekdays}</p>
                          <p>Saturday: {location.hours.saturday}</p>
                          <p>Sunday: {location.hours.sunday}</p>
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-stone-800 mb-3 flex items-center">
                          <Phone className="h-5 w-5 mr-2 text-amber-700" />
                          Contact Info
                        </h4>
                        <div className="text-stone-600 space-y-1">
                          <p>{location.phone}</p>
                          <p>{location.email}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-stone-800 mb-3">Features & Services</h4>
                      <div className="flex flex-wrap gap-2">
                        {location.features.map((feature, index) => (
                          <span 
                            key={index}
                            className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-medium"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="mt-6 flex space-x-4">
                      <button className="bg-stone-800 text-white px-6 py-3 rounded-full hover:bg-amber-700 transition-colors">
                        Reserve Table
                      </button>
                      <button className="border-2 border-stone-300 text-stone-700 px-6 py-3 rounded-full hover:border-amber-700 hover:text-amber-700 transition-colors">
                        View Menu
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-amber-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-script text-white mb-4">Can't Find What You're Looking For?</h2>
          <p className="text-xl text-amber-100 mb-8">
            Get in touch with your nearest branch for personalized assistance
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-amber-700 px-8 py-4 rounded-full hover:bg-amber-50 transition-colors font-semibold flex items-center justify-center">
              <Phone className="h-5 w-5 mr-2" />
              Call Us
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-amber-700 transition-colors flex items-center justify-center">
              <Mail className="h-5 w-5 mr-2" />
              Send Email
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}