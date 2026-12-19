import { motion, PanInfo } from "framer-motion";
import { useState } from "react";
import { rituals, wedding } from "../data";
import { fmtDate, toDev } from "../utils";

const wrap = (n: number) => (n + rituals.length) % rituals.length;
// distinct neighbours only (avoids the same card showing twice when there are few cards)
const offsets = rituals.length >= 5 ? [-2, -1, 0, 1, 2] : rituals.length === 4 ? [-1, 0, 1, 2] : [-1, 0, 1];

export default function Rituals() {
  const [i, setI] = useState(0);
  const item = rituals[i];
  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -50) setI(wrap(i + 1));
    else if (info.offset.x > 50) setI(wrap(i - 1));
  };

  return (
    <section className="border-t border-gold-soft/60 px-4 py-20 text-center">
      <p className="font-display text-sm tracking-[0.3em] text-gold-deep">॥ शगुन के पल ॥</p>
      <h2 className="mt-3 font-display text-3xl text-maroon md:text-4xl">वैवाहिक कार्यक्रम एवं मांगलिक प्रसंग</h2>
      <div className="mx-auto mt-4 inline-block rounded-full border border-gold-soft bg-white/60 px-5 py-1.5 text-sm">
        📅 {Number(wedding.rangeStart.slice(8))} — {fmtDate(wedding.rangeEnd, false)}
      </div>
      <p className="mt-3 text-sm text-maroon/80">सगाई • हल्दी • मेहंदी • विवाह</p>

      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.2}
        onDragEnd={onDragEnd}
        className="relative mx-auto mt-10 flex h-[300px] max-w-md items-center overflow-hidden px-4 md:h-[340px] md:max-w-xl"
      >
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -30, rotate: -4 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex h-[240px] w-[150px] shrink-0 md:h-[280px] md:w-[175px] flex-col items-center justify-center rounded-3xl border-[3px] border-gold-soft bg-white text-7xl shadow-xl"
        >
          <span className="absolute left-2 top-2 z-10 h-4 w-4 border-l-2 border-t-2 border-gold" />
          <span className="absolute right-2 top-2 z-10 h-4 w-4 border-r-2 border-t-2 border-gold" />
          <span className="absolute bottom-2 left-2 z-10 h-4 w-4 border-b-2 border-l-2 border-gold" />
          <span className="absolute bottom-2 right-2 z-10 h-4 w-4 border-b-2 border-r-2 border-gold" />
          <img src={item.image} alt={item.title} draggable={false} className="absolute inset-[10px] h-[calc(100%-20px)] w-[calc(100%-20px)] select-none rounded-2xl object-cover" />
        </motion.div>

        {/* Curved list of rituals: active one is crisp, neighbours fan out */}
        <div className="relative ml-4 h-full flex-1">
          {offsets.map((d) => {
            const r = rituals[wrap(i + d)];
            const active = d === 0;
            return (
              <motion.button
                key={r.title}
                onClick={() => setI(wrap(i + d))}
                animate={{ y: d * 64, rotate: d * 12, opacity: active ? 1 : 0.5 - Math.abs(d) * 0.12, scale: active ? 1 : 0.8 }}
                transition={{ type: "spring", stiffness: 140, damping: 20 }}
                className={`absolute left-0 top-1/2 -mt-5 flex origin-left items-center gap-2 text-left font-display ${active ? "text-lg text-maroon" : "text-xs text-maroon/70"}`}
              >
                {active && <span className="h-3 w-3 shrink-0 rounded-full bg-gold" />}
                {r.title}
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      <div className="mx-auto mt-2 max-w-sm md:max-w-md rounded-3xl border-2 border-gold-soft bg-white px-4 py-3 shadow-lg">
        <div className="flex items-center justify-between">
          <button aria-label="पिछला" onClick={() => setI(wrap(i - 1))} className="flex h-10 w-10 items-center justify-center rounded-full bg-maroon text-xl text-cream">‹</button>
          <div>
            <p className="text-xs text-maroon/70">मांगलिक रस्म {toDev(String(i + 1).padStart(2, "0"))} / {toDev(String(rituals.length).padStart(2, "0"))}</p>
            <p className="font-display text-lg text-maroon">{item.title}</p>
          </div>
          <button aria-label="अगला" onClick={() => setI(wrap(i + 1))} className="flex h-10 w-10 items-center justify-center rounded-full bg-maroon text-xl text-cream">›</button>
        </div>
        <div className="mt-2 flex justify-center gap-2 border-t border-gold-soft/50 pt-2">
          {rituals.map((_, n) => (
            <motion.span
              key={n}
              animate={{ width: n === i ? 30 : 9, backgroundColor: n === i ? "#7a0a1e" : "#e8cf82" }}
              className="h-2 rounded-full"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
