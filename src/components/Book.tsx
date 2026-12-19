import { AnimatePresence, motion } from "framer-motion";
import { ReactNode, useState } from "react";
import { family, wedding } from "../data";
import { fmtDate, fmtTime, toDev } from "../utils";

interface Page {
  label: string;
  top: ReactNode;
  bottom: ReactNode;
}

const Gold = ({ children }: { children: ReactNode }) => (
  <p className="font-display text-[11px] tracking-[0.2em] text-gold-deep">{children}</p>
);

const pages: Page[] = [
  {
    label: "श्री गणेश आराधना",
    top: (
      <>
        <Gold>॥ ॐ श्री गणेशाय नमः ॥</Gold>
        <div className="mt-3 flex h-24 w-24 items-center justify-center rounded-full bg-gold-soft/30 text-6xl">
         <img src="/book/ganeshji.jpg" alt="ॐ" className="h-full w-full object-contain p-2" />       
        </div>
        <p className="mt-3 font-display text-lg leading-snug text-maroon">
          वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।
          <br />
          निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥
        </p>
      </>
    ),
    bottom: (
      <>
        <p className="text-sm leading-relaxed text-maroon">
          ॥ मङ्गलम् भगवान् विष्णुः मङ्गलम् गरुडध्वजः।
          <br />
          मङ्गलम् पुण्डरीकाक्षः मङ्गलाय तनो हरिः ॥
        </p>
        <p className="mt-3 rounded-full border border-gold-soft bg-cream-warm px-4 py-2 text-xs text-maroon">
          ॥ ॐ स्वस्ति न इन्द्रो वृद्धश्रवाः • मङ्गलम् भवतु ॥
        </p>
        <p className="mt-3 text-xs text-maroon/80">
          परमपिता परमात्मा के असीम आशीर्वाद से मांगलिक परिणय संस्कार का सस्नेह आमंत्रण पत्र
        </p>
      </>
    ),
  },
  {
    label: "शुभ विवाह • वर-वधू",
    top: (
      <>
        <Gold>॥ मांगलिक पाणिग्रहण संस्कार ॥</Gold>
        <h3 className="mt-2 font-display text-4xl text-maroon">शुभ विवाह</h3>
        <p className="mt-2 text-xs italic text-gold-deep">
          “मांगल्यं तन्तुनानेन मम जीवनहेतुना। कण्ठे बध्नामि सुभगे त्वं जीव शरदः शतम्॥”
        </p>
      </>
    ),
    bottom: (
      <div className="space-y-2 text-maroon">
        <p className="text-[10px] text-gold-deep">॥ चिरंजीवी • वर ॥</p>
        <p className="font-display text-xl">{wedding.groomFull}</p>
        <p className="text-[11px]">सुपुत्र: {wedding.groomParents} • {wedding.groomFamily}</p>
        <p className="pt-1 text-[10px] text-gold-deep">॥ सौभाग्यकांक्षिणी • वधू ॥</p>
        <p className="font-display text-xl">{wedding.brideFull}</p>
        <p className="text-[11px]">सुपुत्री: {wedding.brideParents} • {wedding.brideFamily}</p>
      </div>
    ),
  },
  {
    label: "पाणिग्रहण मुहूर्त",
    top: (
      <>
        <Gold>॥ पाणिग्रहण संस्कार एवं हस्तमिलाप ॥</Gold>
        <div className="mt-3 text-6xl">
          <img src="/book/s.jpg" alt="पाणिग्रहण" className="mt-3 h-20 w-auto object-contain" />
        </div>
        <p className="mt-3 text-sm italic text-gold-deep">“यदेतद्हृदयं तव तदस्तु हृदयं मम”</p>
        <p className="text-[10px] text-maroon/70">(तुम्हारा हृदय मेरा हो, और मेरा हृदय तुम्हारा हो)</p>
      </>
    ),
    bottom: (
      <div className="w-full rounded-2xl border border-gold-soft bg-white px-4 py-4 text-maroon shadow">
        <p className="text-[10px] text-gold-deep">शुभ विवाह तिथि</p>
        <p className="font-display text-xl">{fmtDate(wedding.weddingDate)}</p>
        <p className="mt-2 text-[10px] text-gold-deep">पाणिग्रहण सारा मुहूर्त</p>
        <p className="font-display text-xl">{fmtTime(wedding.muhurat)} </p>
        <p className="mt-2 text-[10px] opacity-70">नक्षत्र, पाणिग्रहण एवं सप्तपदी महासंकल्प</p>
      </div>
    ),
  },
  {
    label: "पावन विवाह स्थल",
    top: (
      <>
        <Gold>॥ पावन वैवाहिक स्थल ॥</Gold>
        <h3 className="mt-3 font-display text-2xl leading-snug text-maroon">
          {wedding.venue}
        </h3>
        <p className="mt-2 text-sm text-maroon/90">{wedding.venueAddress}</p>
        <p className="mt-2 text-sm italic text-gold-deep">“आपके आगमन से ही हमारे उत्सव की शोभा है”</p>
      </>
    ),
    bottom: (
      <div className="w-full space-y-2 text-maroon">
        <div className="space-y-1 rounded-2xl border border-gold-soft bg-white px-3 py-3 text-xs shadow">
          <p className="flex justify-between"><span>सगाई एवं हल्दी</span><b>{fmtDate(wedding.rangeStart)}</b></p>
          <p className="flex justify-between"><span>मेहंदी एवं पाणिग्रहण:</span><b>{fmtDate(wedding.weddingDate)}</b></p>
        </div>
        <p className="font-display text-sm">॥ शाही स्वागत एवं सत्कार ॥</p>
        <a href={wedding.mapsUrl} target="_blank" rel="noreferrer" className="text-xs text-gold-deep underline">
          📍 {wedding.venue}, जबलपुर • Google Maps
        </a>
      </div>
    ),
  },
  {
    label: "परिवारजन",
    top: (
      <>
        <Gold>॥ दर्शनाभिलाषी ॥</Gold>
        <ul className="mt-3 space-y-1 text-sm text-maroon">
          {family.darshanabhilashi.map((n) => <li key={n}>{n}</li>)}
        </ul>
      </>
    ),
    bottom: (
      <div className="grid w-full grid-cols-2 gap-3 text-maroon">
        <div>
          <Gold>॥ स्वागतोत्सुक ॥</Gold>
          <ul className="mt-2 space-y-1 text-xs">{family.swagatotsuk.map((n) => <li key={n}>{n}</li>)}</ul>
        </div>
        <div>
          <Gold>॥ विनीत ॥</Gold>
          <ul className="mt-2 space-y-1 text-xs">{family.vineet.map((n) => <li key={n}>{n}</li>)}</ul>
        </div>
      </div>
    ),
  },
];

export default function Book() {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const go = (n: number) => {
    if (n < 0 || n >= pages.length) return;
    setDir(n > i ? 1 : -1);
    setI(n);
  };
  const page = pages[i];

  return (
    <div className="mx-auto mt-8 w-full max-w-[420px] rounded-[2.2rem] md:max-w-[480px] border-[6px] border-gold bg-gold p-[3px] shadow-[0_20px_50px_rgba(122,10,30,0.25)]">
      <div className="rounded-[2rem] border-[3px] border-maroon bg-cream-warm p-3">
        <div className="relative h-[500px] rounded-2xl min-[400px]:h-[440px] bg-cream" style={{ perspective: 1400 }}>
          <div className="pointer-events-none absolute inset-2 rounded-lg border border-gold-soft" />
          <div className="pointer-events-none absolute inset-[14px] rounded border border-maroon/15" />
          <AnimatePresence initial={false} mode="popLayout" custom={dir}>
            <motion.div key={i} className="absolute inset-0 flex flex-col">
              {/* top half */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45 }}
                className="flex h-1/2 flex-col items-center justify-center px-4 text-center min-[400px]:px-8"
              >
                {page.top}
              </motion.div>
              <div className="h-[3px] bg-gradient-to-r from-transparent via-gold to-transparent" />
              {/* bottom half folds down from the middle crease */}
              <motion.div
                initial={{ rotateX: dir > 0 ? -88 : 88, opacity: 0.4 }}
                animate={{ rotateX: 0, opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "top center" }}
                className="flex h-[calc(50%-3px)] flex-col items-center justify-center px-4 text-center min-[400px]:px-8"
              >
                {page.bottom}
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-3 flex items-center justify-between px-2">
          <div className="text-left text-maroon">
            <span className="font-display text-sm">
              पृष्ठ {toDev(String(i + 1).padStart(2, "0"))} / {toDev(String(pages.length).padStart(2, "0"))}
            </span>
            <span className="mx-2 text-gold">•</span>
            <span className="font-display text-sm">{page.label}</span>
          </div>
          <div className="flex gap-2">
            {[-1, 1].map((d) => (
              <button
                key={d}
                aria-label={d < 0 ? "पिछला" : "अगला"}
                onClick={() => go(i + d)}
                disabled={i + d < 0 || i + d >= pages.length}
                className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-gold text-maroon disabled:opacity-30"
              >
                {d < 0 ? "‹" : "›"}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-2 flex justify-center gap-2 pb-1">
          {pages.map((_, n) => (
            <motion.button
              key={n}
              aria-label={`पृष्ठ ${n + 1}`}
              onClick={() => go(n)}
              animate={{ width: n === i ? 32 : 10, backgroundColor: n === i ? "#7a0a1e" : "#d4a93a" }}
              className="h-2.5 rounded-full"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
