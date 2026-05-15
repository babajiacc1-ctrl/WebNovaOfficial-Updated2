"use client";

import { motion } from "framer-motion";
import { XCircle, CheckCircle2, TrendingUp, ShieldCheck } from "lucide-react";

export function Comparison() {
  return (
    <section id="why-us" className="py-24 relative overflow-hidden">
      <div className="container px-6 mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary font-bold tracking-widest text-xs uppercase">THE TRUTH ABOUT WEBSITES</span>
          <h2 className="font-space font-bold text-4xl md:text-6xl mt-4 mb-6">Kenapa Anda Rugi Tanpa Website Premium?</h2>
          <p className="max-w-2xl mx-auto text-muted-foreground text-lg">
            Zaman sekarang, bisnes tanpa website profesional adalah bisnes yang "tidak wujud" di mata pelanggan. WebNova hadir untuk selesaikan masalah ini.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-[2.5rem] bg-red-500/5 border border-red-500/10"
          >
            <div className="flex items-center gap-3 mb-6">
              <XCircle className="text-red-500" size={32} />
              <h3 className="font-space font-bold text-2xl">Tanpa Website: Bisnes Nampak Murah</h3>
            </div>
            <div className="glass p-6 rounded-2xl border-white/5 relative italic text-muted-foreground">
              "Kenapa aku patut percaya diorang ni? Macam tak serius je..." — Calon Customer Anda
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-[2.5rem] bg-primary/5 border border-primary/20 shadow-[0_0_50px_rgba(108,71,255,0.1)]"
          >
            <div className="flex items-center gap-3 mb-6">
              <CheckCircle2 className="text-primary" size={32} />
              <h3 className="font-space font-bold text-2xl">Dengan WebNova: Bisnes Nampak Premium</h3>
            </div>
            <div className="glass p-6 rounded-2xl border-white/10 relative italic font-medium">
              "Wau, professional gila! Jenama ni memang kualiti tinggi." — Calon Customer Anda
            </div>
          </motion.div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-12 mt-20">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center text-primary">
              <TrendingUp size={32} />
            </div>
            <div>
              <h4 className="font-space font-bold text-xl uppercase tracking-tighter">Sales Growth</h4>
              <p className="text-muted-foreground text-sm">Automatic conversion machine</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#00D4FF10] flex items-center justify-center text-[#00D4FF]">
              <ShieldCheck size={32} />
            </div>
            <div>
              <h4 className="font-space font-bold text-xl uppercase tracking-tighter">Unmatched Trust</h4>
              <p className="text-muted-foreground text-sm">Build authority in your niche</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
