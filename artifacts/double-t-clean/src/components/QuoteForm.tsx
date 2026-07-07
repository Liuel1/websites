import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, CheckCircle2, MessageCircle } from 'lucide-react';

export default function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="quote" className="py-24 px-6 bg-secondary/50">
      <div className="container mx-auto max-w-7xl">
        <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            
            {/* Left side: Form */}
            <div className="p-10 md:p-16">
              <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-4">Request a Free Quote</h2>
              <p className="text-muted-foreground font-medium mb-8">
                Fill out the form below and we'll get back to you within the hour with an estimate.
              </p>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-accent/10 border border-accent/20 p-8 rounded-2xl text-center py-16"
                  >
                    <CheckCircle2 className="h-16 w-16 text-accent mx-auto mb-6" />
                    <h3 className="text-2xl font-bold text-primary mb-2">Thank you!</h3>
                    <p className="text-lg text-foreground/80">
                      Your request has been received. We will call you back within the hour to discuss your needs and provide a quote.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="quote-name" className="text-sm font-bold text-foreground">Name</label>
                        <input 
                          id="quote-name"
                          required 
                          type="text" 
                          placeholder="Your full name"
                          className="w-full h-12 px-4 rounded-lg border border-border bg-background focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all text-foreground" 
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="quote-phone" className="text-sm font-bold text-foreground">Phone Number</label>
                        <input 
                          id="quote-phone"
                          required 
                          type="tel" 
                          placeholder="e.g. 0911..."
                          className="w-full h-12 px-4 rounded-lg border border-border bg-background focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all text-foreground" 
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="quote-service" className="text-sm font-bold text-foreground">Service Type</label>
                      <select id="quote-service" required defaultValue="" className="w-full h-12 px-4 rounded-lg border border-border bg-background focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all text-foreground appearance-none">
                        <option value="" disabled>Select a service</option>
                        <option value="home-deep">Home Deep Cleaning</option>
                        <option value="office">Office &amp; Commercial Cleaning</option>
                        <option value="sofa-carpet">Sofa &amp; Carpet Cleaning</option>
                        <option value="post-construction">Post-Construction Cleaning</option>
                        <option value="move">Move-In/Move-Out Cleaning</option>
                        <option value="scheduled">Regular Scheduled Cleaning</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="quote-size" className="text-sm font-bold text-foreground">Property Size</label>
                        <select id="quote-size" required defaultValue="" className="w-full h-12 px-4 rounded-lg border border-border bg-background focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all text-foreground appearance-none">
                          <option value="" disabled>Select size</option>
                          <option value="small">Small (Studio/1 Bed)</option>
                          <option value="medium">Medium (2-3 Bed/Small Office)</option>
                          <option value="large">Large (Villa/Large Office)</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="quote-date" className="text-sm font-bold text-foreground">Preferred Date</label>
                        <input 
                          id="quote-date"
                          type="date" 
                          className="w-full h-12 px-4 rounded-lg border border-border bg-background focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all text-foreground" 
                        />
                      </div>
                    </div>

                    <button 
                      type="submit"
                      className="w-full bg-primary text-primary-foreground h-14 rounded-lg font-bold text-lg hover:bg-primary/90 transition-colors mt-4"
                    >
                      Get My Free Quote
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            {/* Right side: Contact Info */}
            <div className="bg-primary text-primary-foreground p-10 md:p-16 flex flex-col justify-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-10 pointer-events-none">
                {/* Decorative background pattern */}
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
              </div>

              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-4">Prefer to talk?</h3>
                <p className="text-primary-foreground/80 font-medium mb-10 text-lg">
                  Call us directly or send a message on WhatsApp. We are ready to answer your questions 24/7.
                </p>

                <div className="space-y-6">
                  <a href="tel:+251986460769" className="flex items-center gap-6 group hover:-translate-y-1 transition-transform">
                    <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center text-accent-foreground shadow-lg shrink-0">
                      <Phone className="h-8 w-8" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-primary-foreground/70 uppercase tracking-wider mb-1">Call Us Anytime</div>
                      <div className="text-3xl font-extrabold">+251 98 646 0769</div>
                    </div>
                  </a>

                  <a href="https://wa.me/251986460769" target="_blank" rel="noreferrer" className="flex items-center gap-6 group hover:-translate-y-1 transition-transform mt-8">
                    <div className="w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-lg shrink-0">
                      <MessageCircle className="h-8 w-8" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-primary-foreground/70 uppercase tracking-wider mb-1">Message on WhatsApp</div>
                      <div className="text-2xl font-extrabold">+251 98 646 0769</div>
                    </div>
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
