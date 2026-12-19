import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { wedding } from "../data";
import { fmtDate, fmtTime } from "../utils";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // maroon cover dissolves smoothly (no tearing)
  const coverOpacity = useTransform(p, [0.08, 0.55], [1, 0]);
  const coverScale = useTransform(p, [0, 0.6], [1, 1.06]);
  const titleY = useTransform(p, [0, 0.5], [0, -50]);
  const hintOpacity = useTransform(p, [0, 0.12], [1, 0]);

  // names stage reveal
  const stageScale = useTransform(p, [0, 0.8], [1.08, 1]);
  const blurV = useTransform(p, [0.1, 0.6], [12, 0]);
  const stageFilter = useTransform(blurV, (v) => `blur(${v}px)`);
  const namesOpacity = useTransform(p, [0.4, 0.7], [0, 1]);
  const namesY = useTransform(p, [0.4, 0.7], [40, 0]);
  const bottomOpacity = useTransform(p, [0.64, 0.9], [0, 1]);
  const bottomY = useTransform(p, [0.64, 0.9], [30, 0]);

  return (
    <section ref={ref} className="relative h-[240svh]">
      <div className="sticky top-0 flex h-[100svh] justify-center overflow-hidden bg-cream-warm">
        <motion.div
          style={{ scale: stageScale, filter: stageFilter }}
          className="relative mt-3 h-[calc(100svh-5.5rem)] w-full max-w-[520px] overflow-hidden md:max-w-[640px] short:h-[calc(100svh-5rem)] short:max-w-[780px] rounded-3xl bg-gradient-to-b from-[#8a2a3a] via-[#6a1228] to-[#2e030b] shadow-2xl"
        >
          <div className="mandala absolute inset-0 opacity-60" />
          <div className="pointer-events-none absolute inset-4 rounded-2xl border border-gold/50" />

          {/* Names in Hindi, centred */}
          <motion.div
            style={{ opacity: namesOpacity, y: namesY }}
            className="absolute inset-x-0 bottom-[34%] top-[8%] flex flex-col items-center justify-center text-center short:bottom-[40%] short:top-[5%] short:flex-row short:gap-5"
          >
            <span className="hero-name font-display leading-[1.5] text-cream [text-shadow:0_4px_18px_rgba(0,0,0,0.55)]">
              {wedding.groom}
            </span>
            <span className="my-1 flex items-center gap-3 font-display text-3xl text-gold-soft">
              <span className="h-px w-10 bg-gold/70" />
              संग
              <span className="h-px w-10 bg-gold/70" />
            </span>
            <span className="hero-name font-display leading-[1.5] text-cream [text-shadow:0_4px_18px_rgba(0,0,0,0.55)]">
              {wedding.bride}
            </span>
          </motion.div>

          {/* Bold, high-contrast info block */}
          <motion.div
            style={{ opacity: bottomOpacity, y: bottomY }}
            className="absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-[#2e030b] via-[#3a0410]/95 to-transparent px-5 pb-7 pt-10 text-center short:pb-3 short:pt-6"
          >
            <p className="font-display text-sm tracking-[0.2em] text-gold-soft">॥ श्री गणेशाय नमः ॥</p>
            <h3 className="hero-title mt-1 font-display leading-[1.45] text-[#ffe08a] [text-shadow:0_3px_16px_rgba(0,0,0,0.65)]">
              ॥ शुभ विवाह ॥
            </h3>
            <p className="mx-auto mt-1 inline-block rounded-full border border-gold bg-black/25 px-4 py-1.5 text-[15px] font-semibold text-cream">
              {fmtDate(wedding.weddingDate)} • {fmtTime(wedding.weddingTime)}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-3 text-[13px] font-semibold text-gold-soft">
              <span>वर: आयुष्मान {wedding.groom}</span>
              <span>वधू: आयुष्मती {wedding.bride}</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Maroon cover */}
        <motion.div
          style={{ opacity: coverOpacity, scale: coverScale }}
          className="paisley absolute inset-0 z-40 flex flex-col items-center justify-center px-4 text-center"
        >
          <motion.div style={{ y: titleY }} className="flex flex-col items-center">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="font-display text-xl text-gold"
            >
              ॥ श्री गणेशाय नमः ॥
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.3, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="gold-text my-2 font-display text-[5.2rem] sm:text-8xl md:text-[8rem] short:my-0 short:text-[3.6rem] short:sm:text-[3.6rem]"
            >
              शुभ विवाह
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.9 }}
              className="font-display text-base leading-relaxed text-gold"
            >
              ॥ {wedding.groom} संग {wedding.bride} • पाणिग्रहण निमंत्रण पत्र ॥
            </motion.p>
          </motion.div>

          <motion.p
            style={{ opacity: hintOpacity }}
            className="absolute bottom-[22%] font-mono text-sm tracking-[0.25em] text-gold"
          >
            ॥ नीचे स्क्रॉल करें • SCROLL ॥
          </motion.p>
          <motion.div
            style={{ opacity: hintOpacity }}
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="absolute bottom-[16%] h-8 w-[2px] short:hidden bg-gradient-to-b from-gold to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
