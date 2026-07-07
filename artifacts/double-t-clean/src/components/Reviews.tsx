import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

export default function Reviews() {
  const reviews = [
    {
      name: "Selamawit T.",
      role: "Homeowner",
      text: "I hired Double T for a deep clean before my family arrived for the holidays. They were on time, extremely professional, and left my house smelling amazing. The attention to detail is unmatched."
    },
    {
      name: "Dawit M.",
      role: "Office Manager",
      text: "Finding a reliable cleaning service in Addis was tough until we found Double T. They handle our office space on weekends, and it's always spotless on Monday mornings. Trustworthy and efficient."
    },
    {
      name: "Meron A.",
      role: "Landlord",
      text: "I use their move-in/move-out service between tenants. They bring all their own supplies and always get the job done right. Makes my life so much easier knowing I can count on them."
    }
  ];

  return (
    <section id="reviews" className="py-24 px-6 bg-background">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-primary mb-6">Client Stories</h2>
          <p className="text-lg text-muted-foreground">
            Don't just take our word for it. Here's what our clients have to say about the Double T standard.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card border border-border p-8 rounded-2xl shadow-sm"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-foreground/80 font-medium leading-relaxed mb-8 italic">
                "{review.text}"
              </p>
              <div>
                <div className="font-bold text-lg text-primary">{review.name}</div>
                <div className="text-sm text-muted-foreground font-semibold uppercase tracking-wider">{review.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
