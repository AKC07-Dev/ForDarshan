import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { birthdayConfig } from "@/lib/birthday-config";

function useSecondsAlive(birth: string) {
  const [secs, setSecs] = useState(() =>
    Math.max(0, Math.floor((Date.now() - new Date(birth).getTime()) / 1000)),
  );
  useEffect(() => {
    const id = setInterval(() => {
      setSecs(Math.max(0, Math.floor((Date.now() - new Date(birth).getTime()) / 1000)));
    }, 1000);
    return () => clearInterval(id);
  }, [birth]);
  return secs;
}

function fireConfetti() {
  const defaults = { spread: 360, ticks: 100, gravity: 0.6, decay: 0.94, startVelocity: 35 };
  const colors = ["#c084fc", "#f0abfc", "#fbcfe8", "#fde68a", "#67e8f9", "#a78bfa"];
  confetti({ ...defaults, particleCount: 80, scalar: 1.2, shapes: ["star"], colors, origin: { x: 0.5, y: 0.4 } });
  confetti({ ...defaults, particleCount: 120, scalar: 0.9, shapes: ["circle"], colors, origin: { x: 0.5, y: 0.4 } });
}

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const seconds = useSecondsAlive(birthdayConfig.birthDate);

  useEffect(() => {
    const t = setTimeout(fireConfetti, 500);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      ref={ref}
      onClick={fireConfetti}
      className="relative min-h-screen flex flex-col items-center justify-center px-6 cursor-pointer overflow-hidden"
    >
      {/* floating background shapes */}
      {[
        { c: "bg-gradient-festive", s: "h-72 w-72", p: "top-10 -left-20", a: "animate-float" },
        { c: "bg-accent/40", s: "h-48 w-48", p: "top-1/3 right-10", a: "animate-float-slow" },
        { c: "bg-primary/30", s: "h-56 w-56", p: "bottom-10 left-1/4", a: "animate-float" },
        { c: "bg-peach", s: "h-32 w-32", p: "bottom-1/4 right-1/4", a: "animate-float-slow" },
      ].map((b, i) => (
        <div
          key={i}
          className={`absolute rounded-full blur-3xl opacity-60 ${b.c} ${b.s} ${b.p} ${b.a}`}
        />
      ))}

      <motion.div
        initial={{ scale: 0.5, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 80, damping: 14, delay: 0.2 }}
        className="relative z-10 text-center max-w-4xl"
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-sm uppercase tracking-[0.4em] text-muted-foreground mb-6"
        >
          ✦ A tiny corner of the internet just for you ✦
        </motion.p>

        <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black leading-[0.95]">
          <span className="block text-foreground">Happy</span>
          <span className="block text-gradient-festive">Birthday,</span>
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, type: "spring" }}
            className="block text-foreground italic"
          >
            {birthdayConfig.name}!
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-8 text-lg md:text-xl text-muted-foreground max-w-xl mx-auto"
        >
          {birthdayConfig.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
          className="mt-12 inline-flex flex-col items-center gap-2 px-8 py-5 rounded-3xl glass shadow-soft"
        >
          <span className="text-xs uppercase tracking-widest text-muted-foreground">
            seconds of being awesome
          </span>
          <span className="text-3xl md:text-4xl font-display font-bold text-gradient-festive tabular-nums">
            {seconds.toLocaleString()}
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="mt-10 text-sm text-muted-foreground"
        >
          (psst — click anywhere for more confetti 🎉)
        </motion.p>
      </motion.div>

      {/* scroll cue */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 text-xs uppercase tracking-widest text-muted-foreground"
      >
        scroll for the good stuff ↓
      </motion.div>
    </section>
  );
}
