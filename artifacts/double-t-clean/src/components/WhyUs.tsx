import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export default function WhyUs() {
  const points = [
    {
      title: "Trained & trustworthy staff",
      desc: "Every cleaner is thoroughly vetted, trained, and highly professional."
    },
    {
      title: "We bring all equipment and supplies",
      desc: "You don't need to provide anything. We use premium, safe cleaning products."
    },
    {
      title: "Flexible scheduling",
      desc: "Available nights, weekends, and holidays to fit your busy life or business hours."
    },
    {
      title: "Satisfaction guaranteed",
      desc: "If you're not happy, we return to make it right. Your satisfaction is our priority."
    }
  ];

  return (
    <section id="why-us" className="py-24 px-6 bg-primary text-primary-foreground">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
              Why Addis Ababa Trusts Double T
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-10">
              We don't just clean; we care for your space as if it were our own. Our commitment to quality, reliability, and thoroughness sets us apart.
            </p>

            <div className="space-y-8">
              {points.map((point, index) => (
                <div key={index} className="flex gap-4">
                  <CheckCircle2 className="h-8 w-8 text-accent shrink-0" />
                  <div>
                    <h4 className="text-xl font-bold mb-2">{point.title}</h4>
                    <p className="text-primary-foreground/70">{point.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative h-full min-h-[400px] lg:min-h-[600px] rounded-2xl overflow-hidden bg-primary-foreground/5 hidden md:block"
          >
            {/* We'll use a sophisticated abstract graphic or placeholder styled deeply since we can't guarantee an image. */}
            <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 to-transparent"></div>
            <div className="absolute inset-4 rounded-xl border border-primary-foreground/10 p-8 flex flex-col justify-end">
              <div className="bg-background/10 backdrop-blur-md border border-background/20 p-6 rounded-xl">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-6 w-6 fill-accent text-accent" />)}
                </div>
                <p className="text-xl font-medium italic text-primary-foreground/90">
                  "Double T completely transformed our office. Professional, fast, and incredibly thorough. Highly recommended!"
                </p>
                <div className="mt-4 font-bold text-accent">— Corporate Client, Bole</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Inline star for the abstract component
function Star(props: any) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}
