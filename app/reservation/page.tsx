'use client';

import { useState } from 'react';
import { Calendar, Clock, Users, Phone, Mail, User, MessageSquare } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function ReservationPage() {
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    guests: '2',
    name: '',
    email: '',
    phone: '',
    specialRequests: ''
  });

  const [step, setStep] = useState(1);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Handle final submission
      console.log('Reservation submitted:', formData);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=1200)',
          }}
        />
        <div className="absolute inset-0 bg-black/50" />
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl font-script mb-4">Reserve Your Table here</h1>
          <p className="text-xl opacity-90">
            Experience exceptional dining in our warm and welcoming atmosphere
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-light text-stone-800 mb-4">How It Works</h2>
            <p className="text-lg text-stone-600">Simple steps to secure your perfect dining experience</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-8 w-8 text-amber-700" />
              </div>
              <h3 className="text-xl font-semibold text-stone-800 mb-2">1. Choose Date & Time</h3>
              <p className="text-stone-600">Select your preferred date and time from our available slots</p>
            </div>
            
            <div className="text-center">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-amber-700" />
              </div>
              <h3 className="text-xl font-semibold text-stone-800 mb-2">2. Party Details</h3>
              <p className="text-stone-600">Tell us about your party size and any special requirements</p>
            </div>
            
            <div className="text-center">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-8 w-8 text-amber-700" />
              </div>
              <h3 className="text-xl font-semibold text-stone-800 mb-2">3. Confirmation</h3>
              <p className="text-stone-600">Receive instant confirmation and prepare for a great experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* Special Dining Experiences */}
      <section className="py-16 bg-stone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-light text-stone-800 mb-4">Special Experiences</h2>
            <p className="text-lg text-stone-600">Make your visit even more memorable</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-semibold text-stone-800 mb-4">Coffee Cupping Session</h3>
              <p className="text-stone-600 mb-4">
                Join our expert baristas for an educational coffee tasting experience. Learn about different 
                origins, processing methods, and brewing techniques.
              </p>
              <ul className="text-stone-600 space-y-2 mb-6">
                <li>• Duration: 90 minutes</li>
                <li>• Group size: 4-8 people</li>
                <li>• Includes: 5 coffee tastings + light snacks</li>
                
              </ul>
              <button className="bg-amber-700 text-white px-6 py-3 rounded-full hover:bg-amber-800 transition-colors">
                Book Cupping Session
              </button>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-semibold text-stone-800 mb-4">Private Events</h3>
              <p className="text-stone-600 mb-4">
                Host your special occasion in our cozy space. Perfect for birthday parties, 
                business meetings, or intimate gatherings.
              </p>
              <ul className="text-stone-600 space-y-2 mb-6">
                <li>• Capacity: Up to 25 people</li>
                <li>• Customizable menu options</li>
                <li>• Dedicated service staff</li>
                <li>• Audio/visual equipment available</li>
              </ul>
              <button className="bg-amber-700 text-white px-6 py-3 rounded-full hover:bg-amber-800 transition-colors">
                Inquire About Events
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Reservation Form */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-stone-50 rounded-2xl p-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-light text-stone-800 mb-4">Make a Reservation</h2>
              <div className="flex justify-center space-x-4 mb-6">
                {[1, 2, 3].map((stepNumber) => (
                  <div key={stepNumber} className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    step >= stepNumber ? 'bg-amber-700 text-white' : 'bg-stone-200 text-stone-600'
                  }`}>
                    {stepNumber}
                  </div>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {step === 1 && (
                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-stone-700 font-semibold mb-2">
                      <Calendar className="inline h-5 w-5 mr-2" />
                      Date
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-stone-700 font-semibold mb-2">
                      <Clock className="inline h-5 w-5 mr-2" />
                      Time
                    </label>
                    <select
                      name="time"
                      value={formData.time}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    >
                      <option value="">Select time</option>
                      <option value="7:00">7:00 AM</option>
                      <option value="8:00">8:00 AM</option>
                      <option value="9:00">9:00 AM</option>
                      <option value="10:00">10:00 AM</option>
                      <option value="11:00">11:00 AM</option>
                      <option value="12:00">12:00 PM</option>
                      <option value="13:00">1:00 PM</option>
                      <option value="14:00">2:00 PM</option>
                      <option value="15:00">3:00 PM</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-stone-700 font-semibold mb-2">
                      <Users className="inline h-5 w-5 mr-2" />
                      Guests
                    </label>
                    <select
                      name="guests"
                      value={formData.guests}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    >
                      {[1,2,3,4,5,6,7,8].map(num => (
                        <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-stone-700 font-semibold mb-2">
                      <User className="inline h-5 w-5 mr-2" />
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-stone-700 font-semibold mb-2">
                      <Mail className="inline h-5 w-5 mr-2" />
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div className="md:col-span-2">
                    <label className="block text-stone-700 font-semibold mb-2">
                      <Phone className="inline h-5 w-5 mr-2" />
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div className="md:col-span-2">
                    <label className="block text-stone-700 font-semibold mb-2">
                      <MessageSquare className="inline h-5 w-5 mr-2" />
                      Special Requests (Optional)
                    </label>
                    <textarea
                      name="specialRequests"
                      value={formData.specialRequests}
                      onChange={handleInputChange}
                      rows={4}
                      placeholder="Any dietary restrictions, special occasions, or other requests..."
                      className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    />
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="text-center">
                  <h3 className="text-2xl font-semibold text-stone-800 mb-6">Confirm Your Reservation</h3>
                  <div className="bg-white rounded-lg p-6 mb-6">
                    <div className="grid md:grid-cols-2 gap-4 text-left">
                      <div>
                        <p className="text-stone-600">Date & Time:</p>
                        <p className="font-semibold text-stone-800">{formData.date} at {formData.time}</p>
                      </div>
                      <div>
                        <p className="text-stone-600">Party Size:</p>
                        <p className="font-semibold text-stone-800">{formData.guests} guests</p>
                      </div>
                      <div>
                        <p className="text-stone-600">Name:</p>
                        <p className="font-semibold text-stone-800">{formData.name}</p>
                      </div>
                      <div>
                        <p className="text-stone-600">Contact:</p>
                        <p className="font-semibold text-stone-800">{formData.email}</p>
                      </div>
                    </div>
                    {formData.specialRequests && (
                      <div className="mt-4 pt-4 border-t">
                        <p className="text-stone-600">Special Requests:</p>
                        <p className="font-semibold text-stone-800">{formData.specialRequests}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="flex justify-between">
                {step > 1 && (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="bg-stone-200 text-stone-700 px-8 py-3 rounded-full hover:bg-stone-300 transition-colors"
                  >
                    Back
                  </button>
                )}
                <button
                  type="submit"
                  className="bg-amber-700 text-white px-8 py-3 rounded-full hover:bg-amber-800 transition-colors ml-auto"
                >
                  {step === 3 ? 'Confirm Reservation' : 'Continue'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}