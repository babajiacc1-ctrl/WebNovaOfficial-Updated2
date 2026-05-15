"use client";

import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone, Instagram, Facebook, Twitter, Linkedin } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="pt-24 pb-12 border-t border-white/5 relative bg-background">
      <div className="container px-6 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-6 group">
              <div className="relative w-10 h-10 overflow-hidden">
                <Image 
                  src="https://files.useyapi.com/33976868-e2a6-48d5-875b-84e674e5a504-logowebnova-removebg-preview.png"
                  alt="WebNova Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="font-space font-bold text-2xl tracking-tighter">
                WEBNOVA
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(108,71,255,0.8)]" />
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-8">
              Agensi reka bentuk web premium yang fokus pada hasil, kualiti, dan kepercayaan.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter, Linkedin].map((Icon, i) => (
                <Link key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary/10 hover:border-primary transition-all">
                  <Icon size={18} />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-space font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              {["Services", "Portfolio", "About Us", "Testimonials"].map((link) => (
                <li key={link}>
                  <Link href={`#${link.toLowerCase().replace(" ", "-")}`} className="hover:text-primary transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-space font-bold text-lg mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary shrink-0" />
                <span>Kuala Lumpur, Malaysia</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="text-primary shrink-0" />
                <a href="mailto:ziekolo47@gmail.com" className="hover:text-primary transition-colors">
                  ziekolo47@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={18} className="text-primary shrink-0" />
                <a href="tel:+601111191350" className="hover:text-primary transition-colors">
                  +60 11-1119 1350
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-space font-bold text-lg mb-6">Newsletter</h4>
            <p className="text-sm text-muted-foreground mb-4">Subscribe for latest design trends.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm w-full outline-none focus:border-primary transition-colors" 
              />
              <button className="bg-primary px-4 py-2 rounded-xl text-white font-bold hover:bg-primary/90 transition-colors">
                Go
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-muted-foreground">
          <p>© {currentYear} WebNova. All rights reserved.</p>
          <div className="flex gap-8">
            <Link href="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
