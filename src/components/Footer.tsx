import React from 'react';
import { Heart, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
export function Footer() {
  return <footer className="bg-navy text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 bg-gradient-to-br from-gold to-gold-dark rounded-xl flex items-center justify-center shadow-lg">
                <Heart className="w-6 h-6 text-navy" fill="currentColor" />
              </div>
              <span className="text-2xl font-serif font-semibold">
                HealthCare Plus
              </span>
            </div>
            <p className="text-white/60 leading-relaxed">
              Providing compassionate, world-class healthcare to our community
              for over 15 years.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-6 text-gold">
              Quick Links
            </h3>
            <ul className="space-y-3 text-white/60">
              <li>
                <a href="#services" className="hover:text-gold transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-gold transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-gold transition-colors">
                  Testimonials
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-gold transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-6 text-gold">Services</h3>
            <ul className="space-y-3 text-white/60">
              <li>Primary Care</li>
              <li>Cardiology</li>
              <li>Pediatrics</li>
              <li>Internal Medicine</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-6 text-gold">
              Connect With Us
            </h3>
            <div className="flex gap-3 mb-6">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => <a key={index} href="#" className="w-11 h-11 bg-white/5 hover:bg-gold/20 backdrop-blur-sm rounded-xl flex items-center justify-center transition-all border border-white/10 hover:border-gold/30">
                  <Icon className="w-5 h-5" />
                </a>)}
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              (555) 123-4567
              <br />
              info@healthcareplus.com
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-white/40 text-sm">
          <p>
            &copy; 2024 HealthCare Plus. All rights reserved. | Privacy Policy |
            Terms of Service
          </p>
        </div>
      </div>
    </footer>;
}