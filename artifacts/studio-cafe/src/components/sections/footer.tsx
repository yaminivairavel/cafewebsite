import { Coffee, Instagram, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-12 border-t border-primary/10">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 text-primary">
            <Coffee className="h-6 w-6" />
            <span className="font-serif font-bold text-xl tracking-tight text-foreground">Studio Cafe</span>
          </div>

          <p className="text-sm text-muted-foreground text-center">
            Sip. Snap. Repeat. — Made with <Heart className="h-3 w-3 inline text-primary" /> in Mumbai
          </p>

          <div className="flex items-center gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <Instagram className="h-4 w-4" />
              @studiocafe
            </a>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-primary/5 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Studio Cafe. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
