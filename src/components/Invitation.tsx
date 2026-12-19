import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { wedding } from "../data";
import { fmtDate, fmtTime } from "../utils";
import Ticket from "./Ticket";
import Book from "./Book";

export default function Invitation() {
  const [open, setOpen] = useState(false);

  return (
    <section className="relative px-4 pb-20 pt-24 text-center">
      <p className="font-display text-sm tracking-[0.3em] text-gold-deep">॥ ॐ श्री गणेशाय नमः ॥</p>
      <h2 className="mt-3 font-display text-4xl leading-tight text-maroon md:text-5xl">मांगलिक परिणय निमंत्रण</h2>

      <div className="mx-auto mt-5 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full border border-gold-soft bg-white/60 px-5 py-2 text-sm text-maroon shadow-sm">
        <span>📅 {fmtDate(wedding.weddingDate)}</span>
        <span className="text-gold">•</span>
        <span>🕖 {fmtTime(wedding.weddingTime)}</span>
      </div>

      <p className="mx-auto mt-4 max-w-sm text-base leading-relaxed md:max-w-lg md:text-lg text-maroon/90">
        परमपिता परमात्मा की असीम अनुकम्पा से {wedding.groom} एवं {wedding.bride} के पावन विवाह का सस्नेह आमंत्रण पत्र
      </p>

      <AnimatePresence mode="wait" initial={false}>
        {!open ? (
          <motion.div
            key="ticket"
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4 }}
          >
            <button
              onClick={() => setOpen(true)}
              className="mx-auto mt-8 rounded-full border-2 border-gold bg-white px-6 py-4 font-display text-lg text-maroon shadow-lg"
            >
              ✂️ दाहिने स्टब को खींचकर या क्लिक करके आमंत्रण खोलें
            </button>
            <Ticket onOpen={() => setOpen(true)} />
          </motion.div>
        ) : (
          <motion.div
            key="book"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <Book />
            <button
              onClick={() => setOpen(false)}
              className="mx-auto mt-6 rounded-full border-2 border-gold bg-white/80 px-6 py-3 font-display text-base text-maroon shadow"
            >
              ↻ ॥ निमंत्रण पत्र पुनः जोड़ें ॥ (Reattach Pass)
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
