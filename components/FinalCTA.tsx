"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function FinalCTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 blur-[150px] rounded-full opacity-30" />
      
      <div className="container relative z-10 px-6 mx-auto">
        <div className="glass p-12 md:p-20 rounded-[3rem] text-center border-white/10 relative overflow-hidden">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative z-10"
          >
            <h2 className="font-space font-bold text-4xl md:text-7xl mb-6">
              Bersedia Nak Upgrade Bisnes Anda?
            </h2>
            <p className="max-w-2xl mx-auto text-muted-foreground text-lg md:text-xl mb-12">
              Dapatkan website bertaraf antarabangsa dengan harga mampu milik. Hubungi kami sekarang untuk konsultasi percuma — tanpa sebarang obligasi.
            </p>

            <div className="flex flex-col items-center gap-6">
              <Button
                asChild
                size="lg"
                className="rounded-full px-12 h-16 text-xl bg-gradient-to-r from-primary to-[#00D4FF] hover:scale-105 transition-transform"
              >
                <a href="https://wa.me/601111191350?text=Hi%20WebNova!%20Saya%20nak%20konsultasi%20percuma%20untuk%20buat%20website." target="_blank" rel="noopener noreferrer">
                  💬 WhatsApp Kami Sekarang — Percuma!
                </a>
              </Button>
              <p className="text-sm text-muted-foreground">
                Balas dalam masa 1 jam · Konsultasi 100% Percuma · Tiada Komitmen Diperlukan
              </p>
            </div>
          </motion.div>

          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
        </div>
      </div>
    </section>
  );
}
