import { motion } from 'framer-motion';
import { Phone, ArrowRight, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden px-6">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-50/50 via-background to-background"></div>
      
      <div className="container mx-auto max-w-7xl relative z-10 flex flex-col items-start md:items-center md:text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 text-accent font-semibold text-sm mb-8 border border-accent/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            Available 24/7 in Addis Ababa
          </div>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl font-extrabold text-primary leading-tight tracking-tight mb-4"
        >
          A Spotless Space, <br className="hidden md:block" />
          Every Time.
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl md:text-2xl font-bold text-foreground/80 mb-6"
        >
          ሙያዊ የጽዳት አገልግሎት — 24/7
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed font-medium"
        >
          Professional home & office cleaning in Addis Ababa. Available 24 hours, 7 days a week. We bring the equipment, you enjoy the pristine results.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row w-full sm:w-auto gap-4 items-center justify-center"
        >
          <a 
            href="tel:+251986460769"
            className="w-full sm:w-auto flex flex-col items-center justify-center bg-primary text-primary-foreground px-8 py-4 rounded-lg font-bold hover:bg-primary/90 transition-colors shadow-sm group"
          >
            <div className="flex items-center gap-2 text-lg">
              <Phone className="h-5 w-5 group-hover:animate-bounce" />
              Call +251 98 646 0769
            </div>
            <span className="text-xs text-primary-foreground/70 mt-1 uppercase tracking-wider">ይደውሉ</span>
          </a>
          
          <button 
            onClick={() => {
              document.querySelector('#quote')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full sm:w-auto flex flex-col items-center justify-center bg-accent text-accent-foreground px-8 py-4 rounded-lg font-bold hover:bg-accent/90 transition-colors shadow-sm group"
          >
            <div className="flex items-center gap-2 text-lg">
              Get a Free Quote
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </div>
            <span className="text-xs text-accent-foreground/80 mt-1 uppercase tracking-wider">ነጻ ዋጋ ይጠይቁ</span>
          </button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 flex flex-wrap justify-center items-center gap-6 text-sm font-semibold text-muted-foreground"
        >
          <div className="flex items-center gap-1.5">
            <div className="flex -space-x-1 mr-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-accent text-accent" />
              ))}
            </div>
            <span className="text-foreground">5.0★</span> Rated
          </div>
          <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-border"></div>
          <div className="flex items-center gap-2">
            24/7 Available
          </div>
          <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-border"></div>
          <div className="flex items-center gap-2">
            Trained Team
          </div>
        </motion.div>
      </div>
    </section>
  );
}
