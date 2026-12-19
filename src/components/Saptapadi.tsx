import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { vows, wedding } from "../data";
import { fmtDate, fmtTime, toDev } from "../utils";

export default function Saptapadi() {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const go = (n: number) => {
    const next = (n + vows.length) % vows.length;
    setDir(n > i ? 1 : -1);
    setI(next);
  };
  const v = vows[i];

  return (
    <section className="bg-cream px-4 py-20 text-center md:px-8 short:py-10">
      <p className="font-display text-sm tracking-[0.3em] text-gold-deep">॥ पावन विवाह संस्कार ॥</p>
      <h2 className="mt-3 font-display text-4xl text-maroon md:text-5xl">सप्तपदी • सात पावन वचन</h2>
      <div className="mx-auto mt-4 inline-flex flex-wrap items-center justify-center gap-x-3 rounded-full border border-gold-soft bg-white/60 px-5 py-1.5 text-sm">
        <span>📅 {fmtDate(wedding.weddingDate)}</span>
        <span className="text-gold">•</span>
        <span>🕖 {fmtTime(wedding.muhurat)}</span>
      </div>
      <p className="mt-3 font-display text-lg italic text-maroon">
        “सखे सप्तपदा भव सा मामनुव्रता भव। मयि ते हृदयम् समर्पयामि॥”
      </p>

      <div className="mx-auto mt-6 max-w-5xl md:grid md:grid-cols-2 md:items-center md:gap-10 lg:gap-16">
      <div>
      <div className="mx-auto w-[min(300px,100%)] rounded-[2rem] md:w-full md:max-w-[400px] border-2 border-gold-soft bg-white p-3 shadow-xl">
        <div className="relative flex h-[clamp(210px,34svh,340px)] items-center justify-center md:h-[clamp(240px,50svh,480px)] short:h-[46svh] overflow-hidden rounded-2xl bg-gradient-to-b from-[#faf6ef] to-[#efe6d8]">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={i}
              custom={dir}
              initial={{ opacity: 0, x: dir * 40, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: dir * -40, scale: 0.96 }}
              transition={{ duration: 0.35 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.x < -50) go(i + 1);
                else if (info.offset.x > 50) go(i - 1);
              }}
              className="flex h-full w-full items-center justify-center p-3"
            >
              <img
                src={v.image}
                alt={v.title}
                draggable={false}
                className="h-full w-full select-none object-contain mix-blend-multiply"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-4 md:mt-5">
        <button aria-label="पिछला" onClick={() => go(i - 1)} className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-gold text-xl text-maroon">‹</button>
        <div className="flex items-center gap-2 rounded-full border border-gold-soft bg-white px-4 py-3">
          {vows.map((_, n) => (
            <motion.span key={n} animate={{ width: n === i ? 30 : 9, backgroundColor: n === i ? "#7a0a1e" : "#e8cf82" }} className="h-2 rounded-full" />
          ))}
        </div>
        <button aria-label="अगला" onClick={() => go(i + 1)} className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-gold text-xl text-maroon">›</button>
      </div>
      </div>

      <div className="md:text-left">
      <AnimatePresence mode="wait">
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
          onClick={() => go(i + 1)}
          className="mx-auto mt-5 max-w-sm cursor-pointer rounded-3xl border border-gold-soft bg-white p-4 text-left shadow-lg md:mt-0 md:max-w-none md:p-6"
        >
          <div className="flex items-start justify-between gap-2 text-maroon">
            <span className="shrink-0 font-display text-sm md:text-base">॥ सप्तपदी {toDev(String(i + 1).padStart(2, "0"))} / {toDev("07")} ॥</span>
            <span className="text-right font-display text-sm leading-snug md:text-lg">{v.title}</span>
          </div>
          <div className="my-2 border-t border-gold-soft/60" />
          <p className="text-center font-display text-gold-deep md:text-xl">{v.mantra}</p>
          <p className="mt-3 rounded-xl border border-gold-soft/60 bg-cream-warm/50 p-3 text-center text-sm italic leading-relaxed text-maroon md:p-4 md:text-lg">
            “{v.text}”
          </p>
          <div className="mt-3 flex justify-between text-xs text-maroon/70 md:text-sm">
            <span>{v.witness ? `साक्षी: ${v.witness}` : "साक्षी: अग्नि देव"}</span>
            <span>कार्ड टैप करके आगे बढ़ें →</span>
          </div>
        </motion.div>
      </AnimatePresence>
      </div>
      </div>
    </section>
  );
}
