import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { music } from "../data";

const EVENTS = ["click", "touchend", "keydown"] as const;

/** Sticky bottom bezel with music on/off. Change the song in src/data.ts (`music`). */
export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [missing, setMissing] = useState(false);
  const userPaused = useRef(false);

  const play = async () => {
    try {
      await audioRef.current?.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };
  const pause = () => {
    audioRef.current?.pause();
    setPlaying(false);
  };
  const toggle = () => {
    if (playing) {
      userPaused.current = true;
      pause();
    } else {
      userPaused.current = false;
      void play();
    }
  };

  // Browsers block autoplay, so music starts on the visitor's first real tap/click/key.
  // If the browser blocks an attempt (for example after a scroll), it keeps listening and tries again.
  useEffect(() => {
    if (missing) return;
    const start = async () => {
      if (userPaused.current) return;
      try {
        await audioRef.current?.play();
        setPlaying(true);
        EVENTS.forEach((e) => window.removeEventListener(e, start));
      } catch {
        /* blocked, so keep listening and try on the next tap */
      }
    };
    EVENTS.forEach((e) => window.addEventListener(e, start));
    return () => EVENTS.forEach((e) => window.removeEventListener(e, start));
  }, [missing]);

  return (
    <motion.div
      initial={{ y: 90 }}
      animate={{ y: 0 }}
      transition={{ delay: 0.8, type: "spring", stiffness: 120, damping: 18 }}
      className="fixed inset-x-0 bottom-0 z-50 border-t-2 border-gold bg-gradient-to-r from-[#3a0410] via-[#5a0615] to-[#3a0410] pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_rgba(0,0,0,0.35)]"
    >
      <audio ref={audioRef} src={music.src} loop preload="auto" onError={() => setMissing(true)} />
      <div className="mx-auto flex max-w-xl items-center gap-3 px-4 py-2.5 short:py-1.5">
        <motion.div
          animate={{ rotate: playing ? 360 : 0 }}
          transition={playing ? { repeat: Infinity, duration: 4, ease: "linear" } : { duration: 0.4 }}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-gold bg-black/30 text-xl text-gold-soft"
        >
          ♪
        </motion.div>

        <div className="min-w-0 flex-1 text-left">
          <p className="truncate font-display text-sm text-gold-soft">{music.title}</p>
          <p className="text-xs text-gold/80">
            {missing ? "संगीत फ़ाइल जोड़ें (public/music)" : playing ? "संगीत चालू" : "संगीत बंद"}
          </p>
        </div>

        {playing && (
          <div className="flex h-5 items-end gap-[3px]" aria-hidden>
            {[0, 1, 2, 3].map((n) => (
              <motion.span
                key={n}
                animate={{ height: ["30%", "100%", "45%", "85%", "30%"] }}
                transition={{ repeat: Infinity, duration: 1 + n * 0.15, ease: "easeInOut" }}
                className="w-[3px] rounded-full bg-gold"
              />
            ))}
          </div>
        )}

        <motion.button
          whileTap={{ scale: 0.92 }}
          onClick={toggle}
          aria-label={playing ? "संगीत बंद करें" : "संगीत चालू करें"}
          className="flex shrink-0 items-center gap-2 rounded-full border border-gold bg-gold/15 px-4 py-2 font-display text-sm text-[#ffe08a]"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 5 6 9H3v6h3l5 4V5z" fill="currentColor" />
            {playing ? <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" /> : <path d="m16 9 5 6m0-6-5 6" />}
          </svg>
          {playing ? "बंद करें" : "चालू करें"}
        </motion.button>
      </div>
    </motion.div>
  );
}
