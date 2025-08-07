'use client';

import { Coffee, Award, Users, Heart, Clock, Star } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const teamMembers = [
  {
    name: "Person 1",
    role: "Head Barista & Co-Founder",
    image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400",
    bio: "With over 10 years of experience in specialty coffee, Maria brings passion and expertise to every cup."
  },
  {
    name: "Person 2",
    role: "Coffee Roaster & Co-Founder",
    image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400",
    bio: "James sources our beans directly from farmers and roasts them to perfection in small batches."
  },
  {
    name: "person 3",
    role: "Pastry Chef",
    image: "https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=400",
    bio: "Sarah creates our delicious pastries and food items using locally sourced, organic ingredients."
  }
];

const milestones = [
  { year: "2019", event: "Amari Coffee opens its doors in Newtown" },
  { year: "2020", event: "Launched online ordering and delivery service" },
  { year: "2021", event: "Won 'Best Coffee Shop' award from Sydney Food & Wine" },
  { year: "2022", event: "Introduced coffee cupping sessions and barista workshops" },
  { year: "2023", event: "Expanded to include specialty food menu" },
  { year: "2024", event: "Celebrating 5 years of serving the community" }
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-r from-amber-50 to-stone-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-script text-stone-800 mb-4">About Us</h1>
          <p className="text-xl text-stone-600 max-w-3xl mx-auto">
            Crafting Culinary Excellence and Coffee Perfection Across Generations
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-light text-stone-800 mb-6">Our Story</h2>
              <p className="text-lg text-stone-600 mb-6 leading-relaxed">
                Amari Coffee began as a dream shared by two passionate coffee enthusiasts, Maria and James. 
                After traveling the world and experiencing diverse coffee cultures, they returned to Sydney 
                with a vision: to create a space where exceptional coffee meets genuine community connection.
              </p>
              <p className="text-lg text-stone-600 mb-6 leading-relaxed">
                Since opening our doors in 2019, we've been dedicated to sourcing the finest beans directly 
                from farmers, roasting them with precision, and serving them with love. Every cup tells a 
                story of craftsmanship, sustainability, and the pursuit of perfection.
              </p>
              <p className="text-lg text-stone-600 mb-8 leading-relaxed">
                Today, Amari Coffee stands as more than just a café – we're a gathering place where 
                neighbors become friends, ideas are born, and every visit feels like coming home.
              </p>
              
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-700 mb-2">5+</div>
                  <div className="text-sm text-stone-600">Years Serving</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-700 mb-2">12</div>
                  <div className="text-sm text-stone-600">Coffee Origins</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-700 mb-2">5000+</div>
                  <div className="text-sm text-stone-600">Happy Customers</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/1251175/pexels-photo-1251175.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Coffee preparation"
                className="rounded-2xl shadow-lg"
              />
              <div className="absolute -bottom-6 -left-6 bg-amber-700 text-white p-6 rounded-2xl">
                <Award className="h-8 w-8 mb-2" />
                <p className="font-semibold">Award Winning</p>
                <p className="text-sm opacity-90">Best Coffee Shop 2021</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light text-stone-800 mb-4">Our Journey</h2>
            <p className="text-lg text-stone-600">Milestones that shaped our story</p>
          </div>
          
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-amber-200"></div>
            
            {milestones.map((milestone, index) => (
              <div key={index} className={`flex items-center mb-8 ${
                index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
              }`}>
                <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8'}`}>
                  <div className="bg-white p-6 rounded-2xl shadow-lg">
                    <div className="text-2xl font-bold text-amber-700 mb-2">{milestone.year}</div>
                    <p className="text-stone-700">{milestone.event}</p>
                  </div>
                </div>
                
                <div className="relative z-10">
                  <div className="w-4 h-4 bg-amber-700 rounded-full border-4 border-white shadow-lg"></div>
                </div>
                
                <div className="w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light text-stone-800 mb-4">Meet Our Team</h2>
            <p className="text-lg text-stone-600">The passionate people behind your perfect cup</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-6">
                  <img 
                    src={member.image}
                    alt={member.name}
                    className="w-48 h-48 rounded-full mx-auto object-cover shadow-lg group-hover:shadow-xl transition-shadow duration-300"
                  />
                  <div className="absolute inset-0 bg-amber-700/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <h3 className="text-2xl font-semibold text-stone-800 mb-2">{member.name}</h3>
                <p className="text-amber-700 font-medium mb-4">{member.role}</p>
                <p className="text-stone-600 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light text-stone-800 mb-4">Our Values</h2>
            <p className="text-lg text-stone-600">What drives us every day</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Coffee className="h-8 w-8 text-amber-700" />
              </div>
              <h3 className="text-xl font-semibold text-stone-800 mb-3">Quality</h3>
              <p className="text-stone-600">We never compromise on the quality of our beans, ingredients, or service.</p>
            </div>
            
            <div className="text-center">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-amber-700" />
              </div>
              <h3 className="text-xl font-semibold text-stone-800 mb-3">Community</h3>
              <p className="text-stone-600">We're committed to building connections and supporting our local community.</p>
            </div>
            
            <div className="text-center">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-amber-700" />
              </div>
              <h3 className="text-xl font-semibold text-stone-800 mb-3">Sustainability</h3>
              <p className="text-stone-600">We source ethically and operate with environmental responsibility in mind.</p>
            </div>
            
            <div className="text-center">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-amber-700" />
              </div>
              <h3 className="text-xl font-semibold text-stone-800 mb-3">Excellence</h3>
              <p className="text-stone-600">We strive for excellence in every aspect of what we do, every single day.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light text-stone-800 mb-4">Our Space</h2>
            <p className="text-lg text-stone-600">A glimpse into our warm and welcoming environment</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=400',
              'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=400',
              'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
              'https://images.pexels.com/photos/1351238/pexels-photo-1351238.jpeg?auto=compress&cs=tinysrgb&w=400',
              'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=400',
              'https://images.pexels.com/photos/2135/food-france-morning-breakfast.jpg?auto=compress&cs=tinysrgb&w=400',
              'https://images.pexels.com/photos/1251175/pexels-photo-1251175.jpeg?auto=compress&cs=tinysrgb&w=400',
              'https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg?auto=compress&cs=tinysrgb&w=400'
            ].map((image, index) => (
              <div key={index} className="aspect-square overflow-hidden rounded-xl hover:scale-105 transition-transform duration-300">
                <img 
                  src={image}
                  alt={`Gallery image ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light text-stone-800 mb-4">What Our Customers Say</h2>
            <p className="text-lg text-stone-600">Real experiences from our valued community</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Shivani Sarkar",
                text: "Amari Coffee has become my second home. The atmosphere is perfect for work, and the coffee is consistently excellent. The team knows my order by heart!",
                rating: 5
              },
              {
                name: "Subhasis Das",
                text: "I've tried coffee shops all over Sydney, but nothing compares to Amari. Their single-origin beans are exceptional, and you can taste the passion in every cup.",
                rating: 5
              },
              {
                name: "Lisa Karmakar",
                text: "The coffee cupping session was incredible! I learned so much about coffee and gained a new appreciation for the craft. Highly recommend!",
                rating: 5
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-amber-500 fill-current" />
                  ))}
                </div>
                <p className="text-stone-600 mb-6 italic leading-relaxed">"{testimonial.text}"</p>
                <p className="font-semibold text-stone-800">- {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-amber-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-script text-white mb-4">Ready to Experience Amari?</h2>
          <p className="text-xl text-amber-100 mb-8">
            Join us for exceptional coffee and warm hospitality
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-amber-700 px-8 py-4 rounded-full hover:bg-amber-50 transition-colors font-semibold">
              Reserve a Table
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-amber-700 transition-colors">
              Explore Our Menu
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}