import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { wedding } from "../data";
import { fmtDate, fmtTime } from "../utils";

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-left">
      <div className="text-xs text-gold/75">{label}</div>
      <div className="text-base font-semibold leading-snug text-[#f6d77a]">{value}</div>
    </div>
  );
}

const TICKET_W = 720;

export default function Ticket({ onOpen }: { onOpen: () => void }) {
  // Scale the whole ticket down to fit narrow phone/tablet screens (no sideways scrolling).
  const wrapRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [h, setH] = useState<number | undefined>(undefined);
  useEffect(() => {
    const fit = () => {
      if (!wrapRef.current || !innerRef.current) return;
      const sc = Math.min(1, wrapRef.current.clientWidth / TICKET_W);
      setScale(sc);
      setH(innerRef.current.offsetHeight * sc);
    };
    fit();
    const ro = new ResizeObserver(fit);
    if (wrapRef.current) ro.observe(wrapRef.current);
    if (innerRef.current) ro.observe(innerRef.current);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className="mx-auto mt-10 w-full max-w-[780px] pb-4" style={{ height: h === undefined ? undefined : h + 16 }}>
      <div
        ref={innerRef}
        style={{ width: TICKET_W, transform: `scale(${scale})`, transformOrigin: "top left", marginLeft: scale < 1 ? 0 : "auto", marginRight: scale < 1 ? 0 : "auto" }}
        className="paisley relative flex overflow-hidden rounded-md border-2 border-gold/60 shadow-[0_10px_30px_rgba(60,0,10,0.4)]">
        {/* Main ticket */}
        <div className="min-w-0 flex-1">
          <div className="flex h-[112px] flex-col items-center justify-center border-b border-gold/50 px-4 text-center">
            <p className="font-display text-xl text-gold-soft">॥ श्री गणेशाय नमः ॥</p>
            <p className="mt-1 text-sm leading-snug text-gold/90">
              विघ्न हरण मंगल करण, गौरी पुत्र गणेश।
              <br />
              प्रथम निमंत्रण आपको, श्री ब्रह्मा विष्णु महेश॥
            </p>
          </div>

          <div className="relative min-h-[290px] px-6 py-5">
            {/* Groom — top-left corner */}
            <div className="absolute left-6 top-5 text-left">
              <p className="font-display text-2xl leading-snug text-[#f6d77a]">{wedding.groomFull}</p>
              <p className="mt-0.5 whitespace-nowrap text-sm leading-snug text-gold-soft/90">सुपुत्र: {wedding.groomParents}</p>
            </div>

            {/* Centre */}
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center">
              <h3 className="font-display text-5xl leading-[1.5] text-[#ffe08a] [text-shadow:0_2px_10px_rgba(0,0,0,0.5)]">शुभ विवाह</h3>
              <p className="font-display text-2xl text-gold-soft">
                {wedding.groom} संग {wedding.bride}
              </p>
            </div>

            {/* Bride — bottom-right corner (diagonal to groom) */}
            <div className="absolute bottom-5 right-6 text-right">
              <p className="font-display text-2xl leading-snug text-[#f6d77a]">{wedding.brideFull}</p>
              <p className="mt-0.5 whitespace-nowrap text-sm leading-snug text-gold-soft/90">सुपुत्री: {wedding.brideParents}</p>
            </div>

            <span className="absolute bottom-5 left-6 flex h-11 w-11 items-center justify-center rounded-full border-2 border-gold/70 font-display text-xl text-gold-soft">
              ॐ
            </span>
          </div>
        </div>

        {/* Perforation */}
        <div className="relative w-0 border-l-2 border-dotted border-gold/60">
          <span className="absolute -left-2 bottom-3 text-sm">✂️</span>
        </div>

        {/* Draggable stub */}
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 80 }}
          dragElastic={0.1}
          whileTap={{ cursor: "grabbing" }}
          onDragEnd={(_, info) => info.offset.x > 40 && onOpen()}
          onClick={onOpen}
          className="w-[210px] shrink-0 cursor-grab bg-black/25"
        >
          <div className="flex h-[112px] items-center justify-center border-b border-gold/50 px-2 text-center font-display text-xl text-gold-soft">
            विवाह समारोह
          </div>
          <div className="space-y-4 px-4 py-5">
            <Field label="अतिथि का नाम" value="मान्यवर अतिथि एवं सपरिवार" />
            <Field label="तिथि" value={fmtDate(wedding.weddingDate, false)} />
            <Field label="समय" value={fmtTime(wedding.weddingTime)} />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
