'use client';

import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageSquare, User, HelpCircle } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const faqs = [
  {
    question: "What are your opening hours?",
    answer: "Our Newtown location is open Monday-Friday 6:30 AM - 4:00 PM, Saturday 7:00 AM - 5:00 PM, and Sunday 8:00 AM - 4:00 PM. Hours may vary by location."
  },
  {
    question: "Do you offer coffee delivery?",
    answer: "Yes! We offer delivery through our online ordering system and popular delivery apps. Minimum order requirements may apply."
  },
  {
    question: "Can I book the space for private events?",
    answer: "Absolutely! We offer private event bookings for groups up to 25 people. Contact us to discuss your requirements and availability."
  },
  {
    question: "Do you have dairy-free milk alternatives?",
    answer: "Yes, we offer oat milk, almond milk, soy milk, and coconut milk as alternatives to dairy milk for all our coffee drinks."
  },
  {
    question: "Do you sell coffee beans to take home?",
    answer: "Yes! We sell our signature blends and single-origin beans in 250g and 1kg bags. Ask our baristas about our current selection."
  },
  {
    question: "Do you offer coffee cupping sessions?",
    answer: "We host coffee cupping sessions every Saturday at 2 PM. Sessions last 90 minutes and cost $35 per person. Advance booking required."
  }
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission
  };

  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-r from-amber-50 to-stone-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-script text-stone-800 mb-4">Contact Us</h1>
          <p className="text-xl text-stone-600 max-w-3xl mx-auto">
            We'd love to hear from you. Get in touch with any questions, feedback, or just to say hello!
          </p>
        </div>
      </section>

      {/* Contact Info & Map */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-light text-stone-800 mb-8">Get in Touch</h2>
              
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="bg-amber-100 p-3 rounded-full">
                    <MapPin className="h-6 w-6 text-amber-700" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-stone-800 mb-2">Visit Us</h3>
                    <p className="text-stone-600 mb-2">
                      123 King Street<br />
                      Newtown, NSW 2042<br />
                      Australia
                    </p>
                    <button className="text-amber-700 hover:text-amber-800 font-medium">
                      Get Directions →
                    </button>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-amber-100 p-3 rounded-full">
                    <Phone className="h-6 w-6 text-amber-700" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-stone-800 mb-2">Call Us</h3>
                    <p className="text-stone-600 mb-2">(02) 9555 0123</p>
                    <p className="text-sm text-stone-500">Available during business hours</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-amber-100 p-3 rounded-full">
                    <Mail className="h-6 w-6 text-amber-700" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-stone-800 mb-2">Email Us</h3>
                    <p className="text-stone-600 mb-2">hello@amaricoffee.com.au</p>
                    <p className="text-sm text-stone-500">We'll respond within 24 hours</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-amber-100 p-3 rounded-full">
                    <Clock className="h-6 w-6 text-amber-700" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-stone-800 mb-2">Business Hours</h3>
                    <div className="text-stone-600 space-y-1">
                      <p>Monday - Friday: 6:30 AM - 4:00 PM</p>
                      <p>Saturday: 7:00 AM - 5:00 PM</p>
                      <p>Sunday: 8:00 AM - 4:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Map */}
            <div>
              <h2 className="text-3xl font-light text-stone-800 mb-8">Find Us</h2>
              <div className="bg-stone-100 rounded-2xl h-96 flex items-center justify-center">
                <div className="text-center text-stone-600">
                  <MapPin className="h-16 w-16 mx-auto mb-4 text-amber-700" />
                  <h3 className="text-xl font-semibold text-stone-800 mb-2">Interactive Map</h3>
                  <p className="mb-4">123 King Street, Newtown NSW 2042</p>
                  <p className="text-sm">Map integration would be embedded here</p>
                  <button className="mt-4 bg-amber-700 text-white px-6 py-3 rounded-full hover:bg-amber-800 transition-colors">
                    Open in Maps
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 bg-stone-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-light text-stone-800 mb-4">Send Us a Message</h2>
            <p className="text-lg text-stone-600">
              Have a question or feedback? We'd love to hear from you.
            </p>
          </div>
          
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-6">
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
                    placeholder="Your full name"
                  />
                </div>
                
                <div>
                  <label className="block text-stone-700 font-semibold mb-2">
                    <Mail className="inline h-5 w-5 mr-2" />
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-stone-700 font-semibold mb-2">
                  <MessageSquare className="inline h-5 w-5 mr-2" />
                  Subject
                </label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                >
                  <option value="">Select a subject</option>
                  <option value="general">General Inquiry</option>
                  <option value="reservation">Reservation Question</option>
                  <option value="catering">Catering & Events</option>
                  <option value="feedback">Feedback</option>
                  <option value="complaint">Complaint</option>
                  <option value="other">Other</option>
                </select>
              </div>
              
              <div>
                <label className="block text-stone-700 font-semibold mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  placeholder="Tell us how we can help you..."
                />
              </div>
              
              <div className="text-center">
                <button
                  type="submit"
                  className="bg-amber-700 text-white px-8 py-4 rounded-full hover:bg-amber-800 transition-colors font-semibold flex items-center mx-auto"
                >
                  <Send className="h-5 w-5 mr-2" />
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-light text-stone-800 mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-stone-600">
              Quick answers to common questions
            </p>
          </div>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-stone-200 rounded-lg">
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-stone-50 transition-colors"
                >
                  <span className="font-semibold text-stone-800">{faq.question}</span>
                  <HelpCircle className={`h-5 w-5 text-amber-700 transition-transform ${
                    expandedFaq === index ? 'rotate-180' : ''
                  }`} />
                </button>
                {expandedFaq === index && (
                  <div className="px-6 pb-4">
                    <p className="text-stone-600 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}