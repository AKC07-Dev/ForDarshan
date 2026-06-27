import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Mail } from "lucide-react";
import { letter, birthdayConfig } from "@/lib/birthday-config";

export function Letter() {
  const [open, setOpen] = useState(false);

  return (
    <section className="relative py-32 px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7 }}
        className="text-center max-w-2xl mx-auto mb-16"
      >
        <p className="text-sm uppercase tracking-[0.4em] text-primary mb-4">For your eyes only</p>
        <h2 className="text-5xl md:text-6xl font-black text-gradient-festive">A little letter</h2>
        <p className="mt-4 text-muted-foreground">Tap the envelope when you're ready.</p>
      </motion.div>

      <div className="relative max-w-xl mx-auto h-[460px] flex items-center justify-center [perspective:1500px]">
        <AnimatePresence mode="wait">
          {!open ? (
            <motion.button
              key="envelope"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8, rotateX: 90 }}
              transition={{ type: "spring", stiffness: 150, damping: 18 }}
              whileHover={{ y: -8, rotate: -1, scale: 1.02 }}
              onClick={() => setOpen(true)}
              className="relative w-full max-w-md aspect-[3/2] bg-gradient-festive rounded-2xl shadow-glow animate-pulse-glow cursor-pointer overflow-hidden"
            >
              {/* envelope flap */}
              <div
                className="absolute inset-x-0 top-0 h-1/2"
                style={{
                  background: "linear-gradient(to bottom, color-mix(in oklab, white 30%, transparent), transparent)",
                  clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                }}
              />
              {/* wax seal */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-20 w-20 rounded-full bg-accent shadow-soft flex items-center justify-center text-accent-foreground font-display font-bold text-2xl">
                {birthdayConfig.name[0]}
              </div>
              <Mail className="absolute bottom-4 right-4 h-5 w-5 text-white/70" />
            </motion.button>
          ) : (
            <motion.div
              key="letter"
              initial={{ opacity: 0, scale: 0.7, rotateX: -90, y: -100 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ type: "spring", stiffness: 80, damping: 18, duration: 1 }}
              className="w-full max-w-lg glass rounded-3xl p-8 md:p-10 shadow-glow"
              style={{ transformStyle: "preserve-3d" }}
            >
              <motion.div
                initial="hidden"
                animate="visible"
                variants={{ visible: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } } }}
              >
                {[
                  <p key="g" className="font-display text-2xl text-foreground italic">{letter.greeting}</p>,
                  ...letter.body.split("\n\n").map((para, i) => (
                    <p key={i} className="mt-4 text-foreground/90 leading-relaxed">{para}</p>
                  )),
                  <p key="s" className="mt-6 font-display text-lg text-primary italic">{letter.signoff}</p>,
                ].map((el, i) => (
                  <motion.div
                    key={i}
                    variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
                    transition={{ duration: 0.5 }}
                  >
                    {el}
                  </motion.div>
                ))}
                <button
                  onClick={() => setOpen(false)}
                  className="mt-8 text-xs uppercase tracking-widest text-muted-foreground hover:text-primary transition"
                >
                  ← seal it back up
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
