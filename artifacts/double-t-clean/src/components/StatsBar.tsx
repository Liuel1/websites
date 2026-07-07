import { motion } from 'framer-motion';
import { Users, Star, Clock } from 'lucide-react';

export default function StatsBar() {
  const stats = [
    {
      icon: <Users className="h-8 w-8 text-accent mb-3" />,
      value: "100+",
      label: "Cleanings Done"
    },
    {
      icon: <Star className="h-8 w-8 text-accent mb-3" />,
      value: "5.0★",
      label: "Average Rating"
    },
    {
      icon: <Clock className="h-8 w-8 text-accent mb-3" />,
      value: "24/7",
      label: "Service Available"
    }
  ];

  return (
    <section className="bg-primary text-primary-foreground py-16 px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 divide-y md:divide-y-0 md:divide-x divide-primary-foreground/10 text-center">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className={`flex flex-col items-center justify-center ${i !== 0 ? 'pt-12 md:pt-0' : ''}`}
            >
              {stat.icon}
              <div className="text-5xl font-extrabold mb-2">{stat.value}</div>
              <div className="text-primary-foreground/70 font-semibold tracking-wide uppercase text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
