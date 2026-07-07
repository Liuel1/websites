import { Sparkles } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-border pt-16 pb-8 px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-16">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="h-6 w-6 text-accent" />
              <span className="font-extrabold text-2xl tracking-tight text-primary">DOUBLE T</span>
            </div>
            <p className="text-muted-foreground font-medium max-w-sm mb-6 leading-relaxed">
              Professional cleaning services for homes and businesses in Addis Ababa. Trusted, reliable, and available 24/7.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-foreground mb-6 text-lg">Contact</h4>
            <ul className="space-y-4 text-muted-foreground font-medium">
              <li>
                <a href="tel:+251986460769" className="hover:text-accent transition-colors">+251 98 646 0769</a>
              </li>
              <li>
                <a href="https://wa.me/251986460769" target="_blank" rel="noreferrer" className="hover:text-accent transition-colors">WhatsApp</a>
              </li>
              <li>
                Bole Brass, Addis Ababa<br/>
                Ethiopia
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-foreground mb-6 text-lg">Service Area</h4>
            <ul className="space-y-4 text-muted-foreground font-medium">
              <li>All of Addis Ababa</li>
              <li>Available 24 Hours</li>
              <li>7 Days a Week</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-semibold text-muted-foreground">
          <div>&copy; {currentYear} Double T Cleaning Service. All rights reserved.</div>
          <div>Website by AI Engineer</div>
        </div>
      </div>
    </footer>
  );
}
