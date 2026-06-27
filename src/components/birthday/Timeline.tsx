import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { timeline } from "@/lib/birthday-config";

export function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="relative py-32 px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7 }}
        className="text-center max-w-2xl mx-auto mb-20"
      >
        <p className="text-sm uppercase tracking-[0.4em] text-primary mb-4">Our journey</p>
        <h2 className="text-5xl md:text-6xl font-black text-gradient-festive">
          The story so far
        </h2>
      </motion.div>

      <div ref={ref} className="relative max-w-4xl mx-auto">
        {/* center line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2" />
        <motion.div
          style={{ height: lineHeight }}
          className="absolute left-4 md:left-1/2 top-0 w-px bg-gradient-festive -translate-x-1/2 origin-top shadow-glow"
        />

        <div className="space-y-20">
          {timeline.map((item, i) => {
            const left = i % 2 === 0;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: left ? -60 : 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, type: "spring" }}
                className={`relative flex items-center ${left ? "md:flex-row" : "md:flex-row-reverse"} flex-row`}
              >
                {/* dot */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10">
                  <motion.div
                    whileInView={{ scale: [0, 1.4, 1] }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="h-5 w-5 rounded-full bg-gradient-festive ring-4 ring-background shadow-glow"
                  />
                </div>

                <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-12">
                  <motion.div
                    whileHover={{ y: -6, rotateX: 4, rotateY: left ? 4 : -4 }}
                    transition={{ type: "spring", stiffness: 200 }}
                    style={{ transformStyle: "preserve-3d" }}
                    className="glass rounded-3xl p-7 shadow-soft"
                  >
                    <span className="text-xs uppercase tracking-widest text-primary font-bold">
                      {item.year}
                    </span>
                    <h3 className="mt-2 text-2xl font-bold text-foreground">{item.title}</h3>
                    <p className="mt-3 text-muted-foreground leading-relaxed">{item.body}</p>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
