import { Phone } from 'lucide-react';

export default function FloatingCallButton() {
  return (
    <a 
      href="tel:+251986460769"
      className="md:hidden fixed bottom-6 right-6 z-50 bg-accent text-accent-foreground p-4 rounded-full shadow-2xl flex items-center gap-3 hover:bg-accent/90 transition-transform active:scale-95"
    >
      <Phone className="h-6 w-6" />
      <span className="font-bold text-lg pr-2">+251 98 646 0769</span>
    </a>
  );
}
