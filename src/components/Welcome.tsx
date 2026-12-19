import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { wedding } from "../data";

export default function Welcome() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    document.body.style.overflow = show ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="paisley fixed inset-0 z-[60] flex flex-col items-center justify-center px-6 text-center"
        >
          <p className="font-display text-xl text-gold">॥ श्री गणेशाय नमः ॥</p>
          <h1 className="gold-text my-2 font-display text-[4rem] sm:text-7xl">शुभ विवाह</h1>
          <p className="font-display text-base text-gold">{wedding.groom} संग {wedding.bride}</p>
          <button
            onClick={() => setShow(false)}
            className="mt-10 rounded-full border-2 border-gold bg-gold/15 px-8 py-4 font-display text-lg text-[#ffe08a]"
          >
            ॥ निमंत्रण खोलें ॥
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}