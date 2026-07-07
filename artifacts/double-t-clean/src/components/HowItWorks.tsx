import { motion } from 'framer-motion';

export default function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Request a Quote",
      description: "Fill out our short form or call us to get a transparent, free estimate for your space."
    },
    {
      num: "02",
      title: "We Arrive & Clean",
      description: "Our trained team arrives on time with all the necessary equipment and premium supplies."
    },
    {
      num: "03",
      title: "Enjoy Your Space",
      description: "Step into a spotless, fresh-smelling environment. Satisfaction guaranteed."
    }
  ];

  return (
    <section id="how-it-works" className="py-24 px-6 bg-secondary/30 relative overflow-hidden">
      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-primary mb-6">How It Works</h2>
          <p className="text-lg text-muted-foreground">
            A seamless, hassle-free process from booking to a sparkling clean finish.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line for Desktop */}
          <div className="hidden md:block absolute top-[4.5rem] left-0 right-0 h-0.5 bg-border z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="flex flex-col items-center text-center relative"
              >
                <div className="w-20 h-20 bg-background border-4 border-accent text-accent font-extrabold text-2xl flex items-center justify-center rounded-full mb-6 shadow-md">
                  {step.num}
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">{step.title}</h3>
                <p className="text-muted-foreground font-medium leading-relaxed max-w-sm">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
