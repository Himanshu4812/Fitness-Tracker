import React from 'react';
import Card from '../components/ui/Card';
import { Mail, Phone } from 'lucide-react';

const Contact = () => {
  return (
    <div className="container mx-auto">
      <h1 className="text-3xl font-bold text-slate-800 mb-6">Contact Us</h1>
      <Card>
        <div className="grid md:grid-cols-2 gap-8 p-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Get in Touch</h2>
            <p className="text-slate-500 mt-2 mb-6">
              Have questions or feedback? We'd love to hear from you. Reach out to us through any of the methods below.
            </p>
            <div className="space-y-4">
              <div className="flex items-center">
                <Mail className="w-5 h-5 text-primary mr-3" />
                <span className="text-slate-600">support@fittrack.com</span>
              </div>
              <div className="flex items-center">
                <Phone className="w-5 h-5 text-primary mr-3" />
                <span className="text-slate-600">(555) 123-4567</span>
              </div>
            </div>
          </div>
          <div>
            <form className="space-y-4">
              <input type="text" placeholder="Your Name" className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
              <input type="email" placeholder="Your Email" className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
              <textarea placeholder="Your Message" rows="5" className="w-full px-3 py-2 border border-slate-300 rounded-lg"></textarea>
              <button type="submit" className="w-full px-4 py-2 text-sm font-semibold text-white bg-primary rounded-lg hover:bg-primary-hover">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Contact;
