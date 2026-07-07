import { motion } from 'framer-motion';
import { Home, Building2, Armchair, Hammer, Truck, CalendarSync } from 'lucide-react';

const services = [
  {
    title: "Home Deep Cleaning",
    description: "Thorough cleaning for every room, focusing on hard-to-reach areas and stubborn grime.",
    icon: <Home className="h-10 w-10 text-primary group-hover:text-accent transition-colors" />,
  },
  {
    title: "Office & Commercial",
    description: "Maintain a pristine workspace for your employees and clients. Available after hours.",
    icon: <Building2 className="h-10 w-10 text-primary group-hover:text-accent transition-colors" />,
  },
  {
    title: "Sofa & Carpet Cleaning",
    description: "Deep extraction and stain removal to revitalize your upholstery and carpets.",
    icon: <Armchair className="h-10 w-10 text-primary group-hover:text-accent transition-colors" />,
  },
  {
    title: "Post-Construction",
    description: "Heavy-duty dust and debris removal to make your newly built or renovated space ready.",
    icon: <Hammer className="h-10 w-10 text-primary group-hover:text-accent transition-colors" />,
  },
  {
    title: "Move-In / Move-Out",
    description: "Ensure you leave your old place spotless or step into a fresh, clean new home.",
    icon: <Truck className="h-10 w-10 text-primary group-hover:text-accent transition-colors" />,
  },
  {
    title: "Regular Scheduled",
    description: "Weekly or bi-weekly maintenance so you never have to worry about cleaning again.",
    icon: <CalendarSync className="h-10 w-10 text-primary group-hover:text-accent transition-colors" />,
  }
];

export default function ServicesGrid() {
  return (
    <section id="services" className="py-24 px-6 bg-background">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-primary mb-6">Expert Cleaning Services</h2>
          <p className="text-lg text-muted-foreground">
            We offer tailored cleaning solutions for every need. Whether it's a one-time deep clean or regular maintenance, our professionals handle it all.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-card border border-card-border p-8 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-xl bg-secondary/50 flex items-center justify-center mb-6">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">{service.title}</h3>
              <p className="text-muted-foreground font-medium leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
