"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <iframe
          src="https://player.vimeo.com/video/1191027564?background=1&autoplay=1&loop=1&byline=0&title=0&muted=1"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[115%] h-[115%] min-w-full min-h-full object-cover pointer-events-none scale-[1.1]"
          allow="autoplay; fullscreen"
          style={{ border: 'none' }}
        ></iframe>
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-background/75 backdrop-blur-[2px]" />
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      <div className="container relative z-10 px-6 mx-auto text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-space font-bold text-4xl md:text-7xl tracking-tight leading-tight md:leading-[1.1] mb-8"
        >
          Web Design and Development
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-10"
        >
          Website premium yang direka khas untuk convert — cantik, laju, dan bersedia untuk iklan Meta & Google.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Button
            asChild
            size="lg"
            className="rounded-full px-8 h-14 text-lg bg-gradient-to-r from-primary to-[#00D4FF] hover:scale-105 transition-transform"
          >
            <a href="https://wa.me/601111191350?text=Hi%20WebNova!%20Saya%20berminat%20untuk%20buat%20website." target="_blank" rel="noopener noreferrer">
              💬 WhatsApp Kami Sekarang
            </a>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-6 text-sm text-foreground/60"
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 size={16} className="text-primary" />
            <span>Reka Bentuk Custom</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 size={16} className="text-primary" />
            <span>Mobile Responsive</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 size={16} className="text-primary" />
            <span>Hasil Terjamin</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
