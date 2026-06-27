import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { X } from "lucide-react";
import { photos } from "@/lib/birthday-config";

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="relative py-32 px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7 }}
        className="text-center max-w-2xl mx-auto mb-16"
      >
        <p className="text-sm uppercase tracking-[0.4em] text-primary mb-4">Receipts</p>
        <h2 className="text-5xl md:text-6xl font-black text-gradient-festive">
          Moments I will never delete
        </h2>
      </motion.div>

      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-4">
        {photos.map((p, i) => (
          <motion.button
            key={i}
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: i * 0.07, type: "spring", stiffness: 90 }}
            whileHover={{ scale: 1.03, rotate: i % 2 ? 1 : -1 }}
            onClick={() => setActive(i)}
            className={`relative overflow-hidden rounded-3xl shadow-soft group ${p.span}`}
          >
            <img
              src={p.src}
              alt={p.caption}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="absolute inset-x-4 bottom-4 text-left text-white text-sm font-medium opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition">
              {p.caption}
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[100] bg-background/80 backdrop-blur-xl flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              transition={{ type: "spring", stiffness: 200, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full bg-card rounded-3xl overflow-hidden shadow-glow"
            >
              <button
                onClick={() => setActive(null)}
                className="absolute top-4 right-4 z-10 h-10 w-10 rounded-full glass flex items-center justify-center hover:scale-110 transition"
              >
                <X className="h-4 w-4" />
              </button>
              <img src={photos[active].src} alt="" className="w-full max-h-[70vh] object-cover" />
              <div className="p-6 text-center">
                <p className="text-lg text-foreground font-medium">{photos[active].caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
