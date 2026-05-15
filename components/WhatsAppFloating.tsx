"use client";

import { motion } from "framer-motion";

export function WhatsAppFloating() {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1 }}
      className="fixed bottom-8 right-8 z-[100]"
    >
      <a
        href="https://wa.me/601111191350?text=Hi%20WebNova!%20Saya%20berminat%20dengan%20servis%20anda."
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex h-16 w-16 items-center justify-center"
      >
        {/* Pulse Animation */}
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-20"></span>
        <span className="absolute inline-flex h-20 w-20 animate-pulse rounded-full bg-green-500 opacity-5"></span>
        
        {/* Button */}
        <div className="relative flex h-full w-full items-center justify-center rounded-full bg-green-500 text-white shadow-[0_10px_40px_rgba(34,197,94,0.4)] transition-transform duration-300 group-hover:scale-110">
          <svg
            viewBox="0 0 24 24"
            className="h-8 w-8 fill-current"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .004 5.412.001 12.048c0 2.12.553 4.189 1.603 6.007L0 24l6.135-1.61a11.81 11.81 0 005.912 1.586h.005c6.636 0 12.046-5.411 12.049-12.047a11.83 11.83 0 00-3.489-8.452z" />
          </svg>
        </div>
        
        {/* Label on hover */}
        <div className="absolute right-full mr-4 hidden group-hover:block whitespace-nowrap rounded-lg bg-white px-4 py-2 text-sm font-bold text-gray-900 shadow-xl">
          Sembang Sekarang
        </div>
      </a>
    </motion.div>
  );
}
