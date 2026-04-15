import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="min-h-screen bg-white pt-24 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">Contact Us</h1>
          <p className="text-zinc-500 text-sm uppercase tracking-wider">We're here to help</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">Get in Touch</h2>
            <p className="text-zinc-600 mb-8 leading-relaxed">
              Whether you have a question about our timepieces, need assistance with an order, or simply want to share your passion for horology, our dedicated team is ready to assist you.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-zinc-100 flex items-center justify-center rounded-full flex-shrink-0">
                  <Phone className="w-5 h-5 text-zinc-900" />
                </div>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider mb-1">Phone</h3>
                  <p className="text-zinc-600">+1 (800) 123-4567</p>
                  <p className="text-zinc-500 text-sm mt-1">Mon-Fri: 9am - 6pm EST</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-zinc-100 flex items-center justify-center rounded-full flex-shrink-0">
                  <Mail className="w-5 h-5 text-zinc-900" />
                </div>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider mb-1">Email</h3>
                  <p className="text-zinc-600">concierge@luxewatch.com</p>
                  <p className="text-zinc-500 text-sm mt-1">We aim to reply within 24 hours</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-zinc-100 flex items-center justify-center rounded-full flex-shrink-0">
                  <MapPin className="w-5 h-5 text-zinc-900" />
                </div>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider mb-1">Boutique</h3>
                  <p className="text-zinc-600">123 Luxury Avenue<br />New York, NY 10022<br />United States</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <form className="bg-zinc-50 p-8">
              <h2 className="text-xl font-serif font-bold text-gray-900 mb-6">Send a Message</h2>
              
              <div className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full bg-white border border-zinc-200 px-4 py-3 text-sm focus:ring-1 focus:ring-black focus:border-black outline-none transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full bg-white border border-zinc-200 px-4 py-3 text-sm focus:ring-1 focus:ring-black focus:border-black outline-none transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">Subject</label>
                  <input 
                    type="text" 
                    id="subject" 
                    className="w-full bg-white border border-zinc-200 px-4 py-3 text-sm focus:ring-1 focus:ring-black focus:border-black outline-none transition-colors"
                    placeholder="How can we help?"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">Message</label>
                  <textarea 
                    id="message" 
                    rows={5}
                    className="w-full bg-white border border-zinc-200 px-4 py-3 text-sm focus:ring-1 focus:ring-black focus:border-black outline-none transition-colors resize-none"
                    placeholder="Your message here..."
                  ></textarea>
                </div>
                
                <button 
                  type="button"
                  className="w-full bg-black text-white px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-zinc-800 transition-colors mt-4"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
