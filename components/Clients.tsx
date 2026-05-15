"use client";

import { motion } from "framer-motion";
import { BadgeCheck, Star } from "lucide-react";
import Image from "next/image";

export function Clients() {
  const clients = [
    {
      name: "Mechaniq",
      description: "Pakar steering rack untuk semua jenis kereta, memastikan prestasi dan keselamatan kereta anda optimum.",
      website: "mechaniq.my.id",
      image: "https://files.useyapi.com/63e4eb53-1d05-4f6f-b0b6-8fdeab12d8c2-image.png",
      badge: "TOP CLIENT #1",
      verified: true,
    },
    {
      name: "Ummar Conti Autoworks",
      description: "Servis premium untuk kereta mewah dengan standard profesional, menjaga setiap detail dan prestasi kereta anda.",
      website: "UmmarAutoworks.my.id",
      image: "https://files.useyapi.com/8b897e10-8640-41dc-bd9b-3e7aeddf2b8c-image.png",
      badge: "TOP CLIENT #2",
      verified: true,
    },
    {
      name: "AC AZBI GROUP",
      description: "Pakar Air Cond Kereta Anda. Lebih 25 tahun pengalaman dalam membaiki dan menyelenggara sistem air cond kenderaan.",
      website: "acazbi.com",
      image: "https://files.useyapi.com/b1972249-d884-4202-83ab-773b4f9e5ec6-image.png",
      badge: "SLOT TERHAD",
      verified: true,
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-black">
      <div className="container px-6 mx-auto">
        <div className="text-center mb-16">
          <span className="text-[#FFD700] font-bold tracking-widest text-xs uppercase">KREDIBILITI TERJAMIN</span>
          <h2 className="font-space font-bold text-4xl md:text-6xl mt-4 mb-6 text-white">TOP 3 CLIENT WebNova</h2>
          <p className="max-w-2xl mx-auto text-gray-400 text-lg">
            Sertai barisan usahawan yang telah berjaya meningkatkan kepercayaan pelanggan dengan rekaan website premium dari WebNova.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {clients.map((client, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-[#050505] rounded-3xl overflow-hidden border border-white/5 group hover:border-[#FFD700]/30 transition-all duration-500"
            >
              {/* Image Header */}
              <div className="relative h-64 w-full bg-[#111]">
                {client.image ? (
                  <Image 
                    src={client.image} 
                    alt={client.name}
                    fill
                    className="object-cover opacity-60 group-hover:opacity-80 transition-opacity"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#111] to-black">
                    <span className="font-space font-bold text-3xl text-white/10 uppercase tracking-tighter">COMING SOON</span>
                  </div>
                )}
                
                {/* Badge Overlay */}
                <div className="absolute top-4 left-4">
                  <div className="bg-[#FFD700] text-black text-[10px] font-bold px-3 py-1 rounded-full shadow-lg">
                    {client.badge}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <h3 className="font-space font-bold text-3xl mb-4 text-white">{client.name}</h3>
                <p className="text-gray-400 text-sm leading-relaxed italic mb-8 min-h-[48px]">
                  "{client.description}"
                </p>

                {/* Link Box */}
                <div className="bg-[#0A0A0A] border border-white/5 rounded-xl p-4 mb-8">
                  <div className="text-[#FFD700] text-[10px] font-bold mb-1 tracking-wider">LINK :</div>
                  {client.website ? (
                    <a 
                      href={`https://${client.website}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-white text-sm font-medium truncate hover:text-[#FFD700] transition-colors block"
                    >
                      {client.website}
                    </a>
                  ) : (
                    <div className="text-white text-sm font-medium truncate opacity-50 italic">
                      Your business here...
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} className="fill-[#FFD700] text-[#FFD700]" />
                    ))}
                  </div>
                  {client.verified && (
                    <div className="text-[#FFD700] text-[10px] font-bold tracking-widest flex items-center gap-2">
                      VERIFIED CLIENT <BadgeCheck size={14} className="text-[#FFD700]" />
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
