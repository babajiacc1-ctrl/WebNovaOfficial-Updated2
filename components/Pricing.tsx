"use client";

import { motion } from "framer-motion";
import { Check, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Pricing() {
  const plans = [
    {
      name: "Basic Website",
      originalPrice: "RM1428",
      price: "RM1000",
      badge: "TERHAD",
      features: [
        "5-Halaman Reka Bentuk Custom",
        "Responsif Mudah Alih",
        "Persediaan SEO Asas",
        "Integrasi Borang Hubungi",
        "Kelajuan Memuatkan Pantas",
      ],
      link: "https://wa.me/601111191350?text=Hi%20WebNova!%20Saya%20berminat%20Pakej%20Basic%20Website%20RM1000.",
      featured: false,
    },
    {
      name: "Website + AI Chatbot",
      originalPrice: "RM2142",
      price: "RM1500",
      badge: "PALING POPULAR",
      features: [
        "Reka Bentuk Premium Berbilang Halaman",
        "AI Chatbot (Knowledge Base)",
        "Popup Penjanaan Prospek",
        "Papan Pemuka Analitis",
        "Strategi SEO Lanjutan",
        "Animasi Premium",
      ],
      link: "https://wa.me/601111191350?text=Hi%20WebNova!%20Saya%20berminat%20Pakej%20Website%20%2B%20AI%20Chatbot%20RM1500.",
      featured: true,
    },
    {
      name: "Full System",
      originalPrice: "RM4285",
      price: "RM3000",
      badge: "TERHAD",
      features: [
        "Integrasi CRM Custom",
        "Pengesahan Pengguna Lanjutan",
        "Sinkronisasi API & Pihak Ketiga",
        "E - COMMERCE",
        "Penyelenggaraan Bulanan",
        "Sokongan Pangkalan Data Penuh",
      ],
      link: "https://wa.me/601111191350?text=Hi%20WebNova!%20Saya%20berminat%20Pakej%20Full%20System%20RM3000.",
      featured: false,
    },
  ];

  return (
    <section 
      id="pricing" 
      className="py-24 relative bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('https://files.useyapi.com/eddccc5a-b7b8-4c2c-90d7-6c8ddd5827ac-image.png')" }}
    >
      {/* Dark overlay to ensure text remains readable on the light cloud background */}
      <div className="absolute inset-0 bg-black/60" />
      
      <div className="container px-6 mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="text-primary font-bold tracking-widest text-xs uppercase">PAKEJ KAMI</span>
          <h2 className="font-space font-bold text-4xl md:text-6xl mt-4 mb-6">Pilih Pelan Pertumbuhan Anda.</h2>
          <p className="max-w-2xl mx-auto text-muted-foreground text-lg mb-10">
            Solusi fleksibel mengikut saiz dan keperluan bisnes anda. Fokus pada hasil, bukan teknikal.
          </p>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-orange-500/10 border border-orange-500/20 text-orange-500 font-bold text-sm">
            <Flame size={16} fill="currentColor" />
            🔥 Tawaran Terhad — Hanya Untuk 10 Pelanggan Terawal Bulan Ini Sahaja.
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`relative p-8 rounded-[2.5rem] border ${
                plan.featured 
                  ? "bg-primary/5 border-primary/30 shadow-[0_0_40px_rgba(108,71,255,0.1)]" 
                  : "bg-white/[0.03] border-white/10"
              }`}
            >
              {plan.badge && (
                <div className={`absolute top-6 right-6 px-3 py-1 rounded-full text-[10px] font-bold tracking-tighter ${
                  plan.featured ? "bg-primary text-white" : "bg-white/10 text-white"
                }`}>
                  {plan.badge}
                </div>
              )}

              <h3 className="font-space font-bold text-2xl mb-2">{plan.name}</h3>
              <div className="flex items-end gap-2 mb-8">
                <span className="text-4xl font-space font-bold">{plan.price}</span>
                <span className="text-muted-foreground line-through text-sm mb-1">{plan.originalPrice}</span>
              </div>

              <div className="space-y-4 mb-10">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                      <Check size={12} className="text-primary" strokeWidth={3} />
                    </div>
                    <span className="text-sm text-foreground/80">{feature}</span>
                  </div>
                ))}
              </div>

              <Button
                asChild
                className={`w-full h-14 rounded-2xl text-lg font-bold transition-all ${
                  plan.featured 
                    ? "bg-primary hover:bg-primary/90 shadow-[0_10px_20px_rgba(108,71,255,0.3)]" 
                    : "bg-white/10 hover:bg-white/20 text-white"
                }`}
              >
                <a href={plan.link} target="_blank" rel="noopener noreferrer">
                  Dapatkan Sekarang →
                </a>
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
