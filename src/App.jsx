import React, { useState } from 'react';
import { Menu, X, ArrowRight, CheckCircle, Instagram, Globe, Palette, Code, Zap, Mail, Phone, MapPin } from 'lucide-react';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Replace this URL with your Google Apps Script Web App URL
    const scriptURL = 'YOUR_GOOGLE_SCRIPT_URL_HERE';
    
    try {
      const response = await fetch(scriptURL, {
        method: 'POST',
        body: JSON.stringify(formData),
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (response.ok) {
        setSubmitted(true);
        setTimeout(() => {
          setSubmitted(false);
          setFormData({ name: '', email: '', phone: '', service: '', message: '' });
        }, 3000);
      } else {
        alert('There was an error submitting the form. Please try again.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('There was an error submitting the form. Please try again.');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* Navigation */}
      <nav className="fixed w-full bg-white shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Globe className="h-8 w-8" style={{ color: '#1F3C88' }} />
              <span className="ml-2 text-xl font-bold" style={{ color: '#1F3C88' }}>Growth_With_Devs</span>
            </div>
            
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="hover:opacity-70 transition" style={{ color: '#1F3C88' }}>Home</a>
              <a href="#services" className="hover:opacity-70 transition" style={{ color: '#1F3C88' }}>Services</a>
              <a href="#process" className="hover:opacity-70 transition" style={{ color: '#1F3C88' }}>Process</a>
              <a href="#contact" className="hover:opacity-70 transition" style={{ color: '#1F3C88' }}>Contact</a>
            </div>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden"
              style={{ color: '#1F3C88' }}
            >
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white shadow-lg">
              <a href="#home" className="block px-3 py-2 hover:bg-gray-100" style={{ color: '#1F3C88' }}>Home</a>
              <a href="#services" className="block px-3 py-2 hover:bg-gray-100" style={{ color: '#1F3C88' }}>Services</a>
              <a href="#process" className="block px-3 py-2 hover:bg-gray-100" style={{ color: '#1F3C88' }}>Process</a>
              <a href="#contact" className="block px-3 py-2 hover:bg-gray-100" style={{ color: '#1F3C88' }}>Contact</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-24 pb-16 px-4" style={{ background: 'linear-gradient(135deg, #1F3C88 0%, #4DA8DA 100%)' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center text-white py-20">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
              Transform Your Ideas Into Digital Reality
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              From Instagram to a stunning website - I bring your vision to life
            </p>
            <a
              href="#contact"
              className="inline-flex items-center px-8 py-4 text-lg font-semibold text-white rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              style={{ backgroundColor: '#2ECC71' }}
            >
              Get Started Today
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4" style={{ color: '#1F3C88' }}>
              What I Offer
            </h2>
            <p className="text-xl" style={{ color: '#2E2E2E' }}>
              Complete digital solutions tailored to your needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="mb-4" style={{ color: '#4DA8DA' }}>
                <Palette className="h-12 w-12" />
              </div>
              <h3 className="text-2xl font-bold mb-4" style={{ color: '#1F3C88' }}>
                Web Design
              </h3>
              <p style={{ color: '#2E2E2E' }}>
                Beautiful, modern websites that capture your brand essence and engage your audience effectively.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="mb-4" style={{ color: '#4DA8DA' }}>
                <Code className="h-12 w-12" />
              </div>
              <h3 className="text-2xl font-bold mb-4" style={{ color: '#1F3C88' }}>
                Web Development
              </h3>
              <p style={{ color: '#2E2E2E' }}>
                Fast, responsive, and SEO-optimized websites built with the latest technologies.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="mb-4" style={{ color: '#4DA8DA' }}>
                <Instagram className="h-12 w-12" />
              </div>
              <h3 className="text-2xl font-bold mb-4" style={{ color: '#1F3C88' }}>
                Social Media Integration
              </h3>
              <p style={{ color: '#2E2E2E' }}>
                Seamless connection between your Instagram presence and your website for maximum impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4" style={{ color: '#1F3C88' }}>
              How It Works
            </h2>
            <p className="text-xl" style={{ color: '#2E2E2E' }}>
              A simple, streamlined process from concept to launch
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '1', title: 'Connect', desc: 'Reach out via Instagram or this website' },
              { step: '2', title: 'Discuss', desc: 'Share your vision and requirements' },
              { step: '3', title: 'Create', desc: 'I design and develop your digital solution' },
              { step: '4', title: 'Launch', desc: 'Your website goes live and thrives' }
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-white mx-auto mb-4"
                  style={{ backgroundColor: '#4DA8DA' }}
                >
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-2" style={{ color: '#1F3C88' }}>
                  {item.title}
                </h3>
                <p style={{ color: '#2E2E2E' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Me */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4" style={{ color: '#1F3C88' }}>
              Why Choose Me?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'Fast turnaround times',
              'Affordable pricing',
              'Responsive design',
              'SEO optimized',
              'Ongoing support',
              'Custom solutions'
            ].map((benefit, idx) => (
              <div key={idx} className="flex items-center space-x-3 bg-white p-4 rounded-lg shadow">
                <CheckCircle className="h-6 w-6 flex-shrink-0" style={{ color: '#2ECC71' }} />
                <span className="text-lg" style={{ color: '#2E2E2E' }}>{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact" className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4" style={{ color: '#1F3C88' }}>
              Let's Bring Your Ideas to Life
            </h2>
            <p className="text-xl" style={{ color: '#2E2E2E' }}>
              Fill out the form below and I'll get back to you within 24 hours
            </p>
          </div>

          {submitted ? (
            <div className="text-center p-8 bg-green-50 rounded-lg">
              <CheckCircle className="h-16 w-16 mx-auto mb-4" style={{ color: '#2ECC71' }} />
              <h3 className="text-2xl font-bold mb-2" style={{ color: '#1F3C88' }}>
                Thank You!
              </h3>
              <p style={{ color: '#2E2E2E' }}>Your message has been sent. I'll contact you soon!</p>
            </div>
          ) : (
            <div className="bg-gray-50 p-8 rounded-lg shadow-lg">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block mb-2 font-semibold" style={{ color: '#1F3C88' }}>
                    Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:border-blue-400"
                    style={{ borderColor: '#4DA8DA' }}
                  />
                </div>
                <div>
                  <label className="block mb-2 font-semibold" style={{ color: '#1F3C88' }}>
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:border-blue-400"
                    style={{ borderColor: '#4DA8DA' }}
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block mb-2 font-semibold" style={{ color: '#1F3C88' }}>
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:border-blue-400"
                    style={{ borderColor: '#4DA8DA' }}
                  />
                </div>
                <div>
                  <label className="block mb-2 font-semibold" style={{ color: '#1F3C88' }}>
                    Service Needed
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:border-blue-400"
                    style={{ borderColor: '#4DA8DA' }}
                  >
                    <option value="">Select a service</option>
                    <option value="web-design">Web Design</option>
                    <option value="web-development">Web Development</option>
                    <option value="social-integration">Social Media Integration</option>
                    <option value="full-package">Full Package</option>
                  </select>
                </div>
              </div>

              <div className="mb-6">
                <label className="block mb-2 font-semibold" style={{ color: '#1F3C88' }}>
                  Tell Me About Your Project *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:border-blue-400"
                  style={{ borderColor: '#4DA8DA' }}
                  placeholder="Describe your idea, goals, and any specific requirements..."
                ></textarea>
              </div>

              <button
                onClick={handleSubmit}
                className="w-full py-4 text-lg font-semibold text-white rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                style={{ backgroundColor: '#2ECC71' }}
              >
                Send Message
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 text-white" style={{ backgroundColor: '#1F3C88' }}>
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex justify-center space-x-6 mb-6">
            <Instagram className="h-6 w-6 hover:opacity-70 cursor-pointer transition" />
          <a href="mailto:miteshsarjare@gmail.com" title="Email us">  <Mail className="h-6 w-6 hover:opacity-70 cursor-pointer transition" /></a>
            <Phone className="h-6 w-6 hover:opacity-70 cursor-pointer transition" />
          </div>
          <p className="text-sm opacity-80">
            © 2026 Growthwithdevs. All rights reserved. | Transforming ideas into digital experiences
          </p>
        </div>
      </footer>
    </div>
  );
}