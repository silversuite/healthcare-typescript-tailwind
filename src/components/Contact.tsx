import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
export function Contact() {
  return <section id="contact" className="py-24 bg-gradient-to-br from-cream to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.6
      }} className="text-center mb-16">
          <span className="text-gold font-semibold tracking-wide uppercase text-sm mb-3 block">
            Connect With Us
          </span>
          <h2 className="text-5xl font-serif font-bold text-navy mb-6">
            Get In Touch
          </h2>
          <p className="text-xl text-navy-light/70 max-w-2xl mx-auto leading-relaxed">
            We're here to help. Reach out to schedule a consultation or ask any
            questions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div initial={{
          opacity: 0,
          x: -30
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.8
        }} className="space-y-8">
            {[{
            icon: Phone,
            title: 'Phone',
            content: '(555) 123-4567',
            sub: 'Mon-Fri: 8am - 6pm'
          }, {
            icon: Mail,
            title: 'Email',
            content: 'info@healthcareplus.com',
            sub: "We'll respond within 24 hours"
          }, {
            icon: MapPin,
            title: 'Location',
            content: '123 Medical Center Drive',
            sub: 'Suite 100, City, ST 12345'
          }, {
            icon: Clock,
            title: 'Hours',
            content: 'Monday - Friday: 8:00 AM - 6:00 PM',
            sub: 'Saturday: 9:00 AM - 2:00 PM'
          }].map((item, index) => <motion.div key={item.title} initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6,
            delay: index * 0.1
          }} className="flex gap-5">
                <div className="w-14 h-14 bg-gradient-to-br from-gold/20 to-gold/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-7 h-7 text-gold" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-navy mb-1">
                    {item.title}
                  </h3>
                  <p className="text-navy-light/80">{item.content}</p>
                  <p className="text-sm text-navy-light/60 mt-1">{item.sub}</p>
                </div>
              </motion.div>)}
          </motion.div>

          <motion.div initial={{
          opacity: 0,
          x: 30
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.8
        }} className="bg-white rounded-3xl p-10 shadow-luxury">
            <h3 className="text-3xl font-serif font-bold text-navy mb-8">
              Send Us a Message
            </h3>
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-navy mb-3">
                  Name
                </label>
                <input type="text" className="w-full px-5 py-4 border border-navy/10 rounded-xl focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all bg-cream/30" placeholder="Your name" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-navy mb-3">
                  Email
                </label>
                <input type="email" className="w-full px-5 py-4 border border-navy/10 rounded-xl focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all bg-cream/30" placeholder="your@email.com" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-navy mb-3">
                  Message
                </label>
                <textarea rows={5} className="w-full px-5 py-4 border border-navy/10 rounded-xl focus:ring-2 focus:ring-gold focus:border-transparent outline-none resize-none transition-all bg-cream/30" placeholder="How can we help you?" />
              </div>

              <motion.button whileHover={{
              scale: 1.02
            }} whileTap={{
              scale: 0.98
            }} type="submit" className="w-full bg-gradient-to-r from-gold to-gold-light text-navy py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all">
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>;
}