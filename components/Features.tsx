"use client";

import { motion } from "framer-motion";
import { Palette, TrendingUp, Zap, Bot } from "lucide-react";

export function Features() {
  const features = [
    {
      title: "Premium Custom Design",
      description: "Bukan template murah. Kami reka bentuk unik yang mencerminkan prestij dan identiti jenama anda — supaya anda nampak berbeza dari pesaing.",
      icon: Palette,
      color: "#6C47FF",
    },
    {
      title: "Conversion-Focused",
      description: "Matlamat kami bukan sekadar cantik. Kami bina untuk menukar pelawat kepada pelanggan sebenar — leads, enquiries, dan sales.",
      icon: TrendingUp,
      color: "#00D4FF",
    },
    {
      title: "Fast & Mobile Responsive",
      description: "Website laju, ringan, dan sempurna di semua peranti. Jangan biarkan customer lari hanya sebab loading lama.",
      icon: Zap,
      color: "#6C47FF",
    },
    {
      title: "AI Chatbot Integration",
      description: "Khidmat pelanggan 24/7 dengan kuasa AI. Jawab soalan customer secara automatik — walaupun tengah malam, tanpa anda perlu ada.",
      icon: Bot,
      color: "#00D4FF",
    },
  ];

  return (
    <section id="services" className="py-24 relative overflow-hidden">
      <div className="container px-6 mx-auto">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-primary font-bold tracking-widest text-xs uppercase"
          >
            KENAPA WEBNOVA?
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="font-space font-bold text-4xl md:text-6xl mt-4 mb-6"
          >
            Kami Bina Website Yang Membawa Hasil.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-muted-foreground text-lg"
          >
            Ramai bina website sekadar untuk ada. Di WebNova, kami gabungkan psikologi jualan dengan reka bentuk bertaraf dunia — hasilnya, bisnes anda nampak profesional, dipercayai, dan mendorong pelawat untuk bertindak.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass p-8 rounded-3xl group hover:scale-[1.02] transition-all duration-300"
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"
                style={{ backgroundColor: `${feature.color}20` }}
              >
                <feature.icon style={{ color: feature.color }} size={28} />
              </div>
              <h3 className="font-space font-bold text-xl mb-4 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
