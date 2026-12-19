import { motion } from "framer-motion";
import { useState } from "react";
import { muhuratTabs } from "../data";
import { fmtDate, fmtTime, hindiMonth } from "../utils";
import DotMatrix from "./DotMatrix";

export default function Muhurat() {
  const [i, setI] = useState(muhuratTabs.length - 1);
  const t = muhuratTabs[i];

  return (
    <section className="px-4 pb-10 pt-20 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold-soft bg-white text-3xl shadow">🏺</div>
      <p className="mt-4 font-display text-xs tracking-[0.3em] text-gold-deep">॥ शुभ विवाह एवं मांगलिक उत्सव मुहूर्त ॥</p>
      <h2 className="mt-2 font-display text-4xl text-maroon md:text-5xl">पावन लग्न एवं उत्सव मुहूर्त</h2>

      <div className="mx-auto mt-6 flex max-w-md justify-between overflow-x-auto rounded-full border-2 border-gold-soft bg-cream-warm/70 p-1.5">
        {muhuratTabs.map((tab, n) => (
          <button key={tab.key} onClick={() => setI(n)} className="relative shrink-0 rounded-full px-3 py-2 font-display text-sm text-maroon">
            {n === i && (
              <motion.span layoutId="muhurat-pill" className="absolute inset-0 rounded-full bg-maroon" transition={{ type: "spring", stiffness: 320, damping: 30 }} />
            )}
            <span className={`relative ${n === i ? "text-cream" : ""}`}>{tab.key}</span>
          </button>
        ))}
      </div>

      <div className="mx-auto mt-6 max-w-md md:max-w-lg rounded-[2rem] border-[3px] border-gold-soft bg-white p-3 shadow-lg">
        <DotMatrix text={String(Number(t.date.slice(8)))} label={hindiMonth(t.date)} />
      </div>

      <div className="mx-auto mt-5 inline-flex flex-wrap items-center justify-center gap-x-3 rounded-full border border-gold-soft bg-white/60 px-5 py-2 text-sm text-maroon">
        <span>📅 {fmtDate(t.date)}</span>
        <span className="text-gold">•</span>
        <span>🕗 {fmtTime(t.time)}</span>
      </div>
      <motion.p key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mx-auto mt-4 max-w-sm font-display text-base italic text-maroon">
        “{t.quote}”
      </motion.p>
    </section>
  );
}
