import { motion } from "framer-motion";
import { wishes } from "@/lib/birthday-config";

const colorMap: Record<string, string> = {
  peach: "bg-[oklch(0.9_0.12_55)] text-[oklch(0.25_0.05_30)]",
  violet: "bg-[oklch(0.85_0.13_310)] text-[oklch(0.25_0.08_300)]",
  cyan: "bg-[oklch(0.88_0.12_200)] text-[oklch(0.25_0.08_220)]",
  pink: "bg-[oklch(0.9_0.1_350)] text-[oklch(0.28_0.08_350)]",
  lime: "bg-[oklch(0.92_0.15_130)] text-[oklch(0.28_0.08_140)]",
};

export function Wishes() {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7 }}
        className="text-center max-w-2xl mx-auto mb-16"
      >
        <p className="text-sm uppercase tracking-[0.4em] text-primary mb-4">tere liye</p>
        <h2 className="text-5xl md:text-6xl font-black text-gradient-festive">
          From the one who loves uh the most
        </h2>
        <p className="mt-4 text-muted-foreground">Drag the notes around — they're yours now.</p>
      </motion.div>

      <div className="relative max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {wishes.map((w, i) => (
          <motion.div
            key={i}
            drag
            dragMomentum={false}
            dragElastic={0.2}
            initial={{ opacity: 0, y: 40, rotate: 0 }}
            whileInView={{ opacity: 1, y: 0, rotate: (i % 2 ? 1 : -1) * (Math.random() * 3 + 1) }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, type: "spring", stiffness: 100 }}
            whileHover={{ scale: 1.05, rotate: 0, zIndex: 20 }}
            whileDrag={{ scale: 1.1, rotate: 0, zIndex: 30, cursor: "grabbing" }}
            className={`relative p-6 rounded-2xl shadow-soft cursor-grab select-none ${colorMap[w.color] ?? colorMap.peach}`}
          >
            {/* tape */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 h-5 w-16 bg-white/40 backdrop-blur rounded-sm shadow-sm" />
            <p className="font-display text-lg leading-snug">"{w.text}"</p>
            <p className="mt-4 text-sm font-bold uppercase tracking-wider opacity-80">— {w.from}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
