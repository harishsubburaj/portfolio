import React from 'react';
import { Mail, MapPin, Phone, Github, Linkedin, Instagram } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { ContactForm } from '../components/contact/ContactForm';
import { motion } from 'framer-motion';
export function ContactPage() {
  return <PageLayout className="pt-24 pb-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            Get In Touch
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Have a project in mind or want to discuss a potential collaboration?
            I'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div initial={{
          opacity: 0,
          x: -20
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.5
        }}>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">
              Contact Information
            </h2>

            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-teal-100 dark:bg-teal-900/30 rounded-lg text-teal-600 dark:text-teal-400">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white">
                    Email
                  </h3>
                  <a href="mailto:harishraj.subburaj@gmail.com" className="text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors">
                    harishraj.subburaj@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-teal-100 dark:bg-teal-900/30 rounded-lg text-teal-600 dark:text-teal-400">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white">
                    Phone
                  </h3>
                  <a href="tel:+919092886934" className="text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors">
                    +91 9092886934
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-teal-100 dark:bg-teal-900/30 rounded-lg text-teal-600 dark:text-teal-400">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white">
                    Location
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    Hosur, Tamil Nadu, India
                  </p>
                </div>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
              Connect on Social
            </h2>
            <div className="flex gap-4">
              <a href="https://github.com/harishsubburaj/" className="p-4 bg-slate-100 dark:bg-slate-800 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-teal-500 hover:text-white dark:hover:bg-teal-500 dark:hover:text-white transition-all duration-300">
                <Github size={24} />
              </a>
              <a href="https://www.linkedin.com/in/mrharishraj/" className="p-4 bg-slate-100 dark:bg-slate-800 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 dark:hover:text-white transition-all duration-300">
                <Linkedin size={24} />
              </a>
              <a href="https://www.instagram.com/harish._.s_/" className="p-4 bg-slate-100 dark:bg-slate-800 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 dark:hover:text-white transition-all duration-300">
                <Instagram size={20} />
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div initial={{
          opacity: 0,
          x: 20
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.5,
          delay: 0.2
        }} className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
              Send a Message
            </h2>
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </PageLayout>;
}