"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const STORAGE_KEY = "noore-intro-seen";
const GOLD = "#B08D57";
const INK = "#4A3519";
const SERIF = "var(--font-heading), 'Cormorant Garamond', Georgia, serif";

// Fixed values (no Math.random) so server and client render identically.
const PETALS = [
  { left: "6%", top: "58%", size: 26, delay: 0.3, dur: 7, sway: 40, rot: 200 },
  {
    left: "16%",
    top: "20%",
    size: 30,
    delay: 1.2,
    dur: 8.5,
    sway: -30,
    rot: -160,
  },
  {
    left: "27%",
    top: "78%",
    size: 18,
    delay: 0.8,
    dur: 6.5,
    sway: 25,
    rot: 240,
  },
  {
    left: "40%",
    top: "6%",
    size: 14,
    delay: 2.0,
    dur: 7.5,
    sway: -35,
    rot: -220,
  },
  { left: "64%", top: "12%", size: 18, delay: 0.5, dur: 8, sway: 30, rot: 180 },
  {
    left: "76%",
    top: "30%",
    size: 24,
    delay: 1.7,
    dur: 7,
    sway: -45,
    rot: -200,
  },
  {
    left: "84%",
    top: "82%",
    size: 28,
    delay: 1.0,
    dur: 6.8,
    sway: 35,
    rot: 260,
  },
  {
    left: "92%",
    top: "40%",
    size: 16,
    delay: 2.4,
    dur: 8.2,
    sway: -25,
    rot: -180,
  },
];

function markSeen() {
  try {
    sessionStorage.setItem(STORAGE_KEY, "true");
  } catch {}
}

/* ---------- Illustrations ---------- */

function Bottle() {
  return (
    <svg
      viewBox="0 0 200 280"
      className="h-full w-full overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="nb-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F7DFA3" />
          <stop offset="55%" stopColor="#E3B964" />
          <stop offset="100%" stopColor="#C99340" />
        </linearGradient>
        <linearGradient id="nb-gold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#9C7430" />
          <stop offset="40%" stopColor="#F2D890" />
          <stop offset="100%" stopColor="#A47B35" />
        </linearGradient>
        <linearGradient id="nb-crystal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF6DD" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#E9C98A" stopOpacity="0.8" />
        </linearGradient>
        <linearGradient id="nb-base" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF3D6" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#F0D79F" stopOpacity="0.7" />
        </linearGradient>
      </defs>

      {/* Faceted crystal cap */}
      <path
        d="M58 20 H142 L168 46 L150 72 H50 L32 46 Z"
        fill="url(#nb-crystal)"
        stroke="#C9A35F"
        strokeWidth="1.2"
      />
      <path
        d="M58 20 L78 72 M142 20 L122 72 M100 20 V72 M32 46 H168 M58 20 L100 46 L142 20"
        stroke="#C9A35F"
        strokeWidth="0.8"
        fill="none"
        opacity="0.7"
      />
      <path
        d="M58 20 L100 46 L78 72 L50 72 L32 46 Z"
        fill="#fff"
        opacity="0.25"
      />

      {/* Gold collar */}
      <rect x="82" y="72" width="36" height="22" fill="url(#nb-gold)" />
      <rect x="72" y="94" width="56" height="12" rx="2" fill="url(#nb-gold)" />

      {/* Glass body */}
      <rect
        x="16"
        y="106"
        width="168"
        height="160"
        rx="16"
        fill="url(#nb-glass)"
        stroke="#F5E3B8"
        strokeWidth="3"
      />
      <rect
        x="16"
        y="232"
        width="168"
        height="34"
        rx="12"
        fill="url(#nb-base)"
        opacity="0.85"
      />
      <rect
        x="28"
        y="116"
        width="12"
        height="108"
        rx="6"
        fill="#fff"
        opacity="0.4"
      />
      <rect
        x="160"
        y="120"
        width="5"
        height="96"
        rx="3"
        fill="#fff"
        opacity="0.25"
      />

      {/* Label */}
      <rect
        x="58"
        y="146"
        width="84"
        height="74"
        fill="#F8EBCF"
        stroke={GOLD}
        strokeWidth="1.2"
      />
      <rect
        x="62"
        y="150"
        width="76"
        height="66"
        fill="none"
        stroke={GOLD}
        strokeWidth="0.5"
        opacity="0.7"
      />
      <text
        x="100"
        y="187"
        textAnchor="middle"
        fontSize="17"
        fill={INK}
        fontFamily={SERIF}
        letterSpacing="1.5"
      >
        NOORE
      </text>
      <text
        x="100"
        y="203"
        textAnchor="middle"
        fontSize="5.5"
        fill={INK}
        fontFamily={SERIF}
        letterSpacing="1.8"
      >
        EAU DE PARFUM
      </text>
    </svg>
  );
}

function Flower({ id }) {
  return (
    <svg
      viewBox="-50 -50 100 100"
      className="h-full w-full overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`fl-${id}`} cx="0.5" cy="0.8" r="0.9">
          <stop offset="0%" stopColor="#F2DEB8" />
          <stop offset="100%" stopColor="#FFFBF1" />
        </radialGradient>
      </defs>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse
          key={a}
          cx="0"
          cy="-24"
          rx="17"
          ry="27"
          transform={`rotate(${a})`}
          fill={`url(#fl-${id})`}
          stroke="#E6D0A4"
          strokeWidth="0.8"
        />
      ))}
      {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <line x1="0" y1="0" x2="0" y2="-12" stroke={GOLD} strokeWidth="0.8" />
          <circle cx="0" cy="-13" r="1.6" fill="#D9B36A" />
        </g>
      ))}
      <circle r="3" fill="#C9A35F" />
    </svg>
  );
}

function Silk({ side, reduced }) {
  const isRight = side === "right";
  const fill = "M0,430 C120,340 260,390 340,260 C400,160 330,70 430,0 L0,0 Z";
  const line = "M0,440 C130,350 270,400 350,265 C410,165 340,75 430,0";
  const line2 = "M0,400 C110,320 230,360 300,240 C350,150 300,70 380,0";

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 430 520"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute ${
        isRight
          ? "bottom-[6%] right-0 h-[62%] w-[42%] -scale-x-100"
          : "left-0 top-0 h-[78%] w-[42%]"
      }`}
    >
      <defs>
        <linearGradient id={`silk-${side}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FBEFD9" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#E9CFA3" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      <motion.path
        d={fill}
        fill={`url(#silk-${side})`}
        initial={{ opacity: 0, x: reduced ? 0 : -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: reduced ? 0.3 : 1.8, ease: "easeOut" }}
      />
      {[line, line2].map((d, i) => (
        <motion.path
          key={i}
          d={d}
          fill="none"
          stroke={GOLD}
          strokeWidth={i ? 1 : 1.6}
          strokeLinecap="round"
          initial={{ pathLength: reduced ? 1 : 0, opacity: i ? 0.5 : 0.85 }}
          animate={{ pathLength: 1 }}
          transition={{
            duration: reduced ? 0.3 : 2.2,
            delay: reduced ? 0 : 0.3 + i * 0.25,
            ease: "easeInOut",
          }}
        />
      ))}
    </svg>
  );
}

/* ---------- Component ---------- */

export default function NooreIntro() {
  const [showIntro, setShowIntro] = useState(true);
  const reduced = useReducedMotion();
  const t = (n) => (reduced ? 0 : n * 0.85); // delay (slightly compressed pacing)
  const d = (n) => (reduced ? 0.3 : n * 0.88); // duration

  const dismiss = useCallback(() => {
    markSeen();
    setShowIntro(false);
  }, []);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(STORAGE_KEY) === "true";
    } catch {}

    if (seen) {
      const frame = requestAnimationFrame(() => setShowIntro(false));
      return () => cancelAnimationFrame(frame);
    }

    const timer = setTimeout(dismiss, reduced ? 1400 : 3800);
    return () => clearTimeout(timer);
  }, [reduced, dismiss]);

  useEffect(() => {
    if (!showIntro) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [showIntro]);

  useEffect(() => {
    if (!showIntro) return;
    const onKey = (e) => e.key === "Escape" && dismiss();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showIntro, dismiss]);

  return (
    <AnimatePresence>
      {showIntro && (
        <motion.div
          key="noore-intro"
          aria-hidden="true"
          onClick={dismiss}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0.2 : 0.75, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex cursor-pointer items-center justify-center overflow-hidden bg-[linear-gradient(160deg,#EFD9B8_0%,#E8CFA7_50%,#F3E3C6_100%)]"
        >
          {/* Center light bloom */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: reduced ? 1 : 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: d(1.6) }}
            className="absolute left-1/2 top-[40%] h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFF4DC]/80 blur-[80px]"
          />

          {/* Reflective floor */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[26%] bg-gradient-to-b from-[#F3E3C6]/0 via-[#F6E8CC]/80 to-[#F0DCB8]"
          />
          {!reduced &&
            [18, 38, 55, 72, 86].map((l, i) => (
              <motion.span
                key={l}
                aria-hidden="true"
                animate={{ opacity: [0.15, 0.55, 0.15] }}
                transition={{
                  duration: 3 + i * 0.4,
                  repeat: Infinity,
                  delay: i * 0.5,
                  ease: "easeInOut",
                }}
                style={{ left: `${l}%`, bottom: `${3 + (i % 3) * 5}%` }}
                className="absolute h-3 w-16 rounded-full bg-white/70 blur-md"
              />
            ))}

          <Silk side="left" reduced={reduced} />
          <Silk side="right" reduced={reduced} />

          {/* Petals */}
          {!reduced &&
            PETALS.map((p, i) => (
              <motion.span
                key={i}
                aria-hidden="true"
                initial={{ opacity: 0, y: 0, rotate: 0 }}
                animate={{
                  opacity: [0, 0.95, 0.95, 0],
                  y: [0, 60, 120, 200],
                  x: [0, p.sway, -p.sway / 2, p.sway],
                  rotate: p.rot,
                }}
                transition={{
                  duration: p.dur,
                  delay: p.delay,
                  ease: "easeInOut",
                  repeat: Infinity,
                }}
                style={{
                  left: p.left,
                  top: p.top,
                  width: p.size,
                  height: p.size * 1.3,
                }}
                className="pointer-events-none absolute hidden rounded-[0_100%_0_100%] bg-gradient-to-br from-[#FFFBF0] to-[#EFD9B2] shadow-[0_3px_10px_rgba(176,141,87,0.3)] sm:block"
              />
            ))}

          {/* Content column */}
          <motion.div
            exit={
              reduced ? { opacity: 0 } : { opacity: 0, y: -14, scale: 1.02 }
            }
            transition={{ duration: reduced ? 0.2 : 0.6, ease: "easeInOut" }}
            className="relative z-10 flex flex-col items-center text-center landscape:scale-[0.82]"
          >
            {/* Stage: everything inside is positioned in % of this square */}
            <div className="relative aspect-square w-[min(88vw,50vh,480px)]">
              {/* Gold arc */}
              <svg
                aria-hidden="true"
                viewBox="0 0 100 100"
                className="absolute left-[10%] top-[2%] h-[80%] w-[80%] -rotate-[115deg] overflow-visible"
              >
                <motion.circle
                  cx="50"
                  cy="50"
                  r="49"
                  fill="none"
                  stroke={GOLD}
                  strokeWidth="0.45"
                  strokeLinecap="round"
                  initial={{ pathLength: reduced ? 0.92 : 0 }}
                  animate={{ pathLength: 0.92 }}
                  transition={{
                    duration: d(2),
                    delay: t(0.3),
                    ease: "easeInOut",
                  }}
                />
              </svg>

              {/* Sparkle on the arc */}
              <motion.svg
                aria-hidden="true"
                viewBox="-10 -10 20 20"
                initial={{ opacity: 0, scale: 0 }}
                animate={
                  reduced
                    ? { opacity: 1, scale: 1 }
                    : { opacity: [0, 1, 0.6, 1], scale: [0, 1.2, 0.9, 1.1] }
                }
                transition={{
                  delay: t(2.1),
                  duration: reduced ? 0.3 : 1.8,
                  repeat: reduced ? 0 : Infinity,
                  repeatType: "mirror",
                }}
                className="absolute left-[56%] top-0 h-[7%] w-[7%]"
              >
                <path
                  d="M0 -9 Q1 -1 9 0 Q1 1 0 9 Q-1 1 -9 0 Q-1 -1 0 -9Z"
                  fill="#FFF6D8"
                />
              </motion.svg>

              {/* Smoke */}
              {!reduced &&
                [0, 1].map((i) => (
                  <motion.span
                    key={i}
                    aria-hidden="true"
                    initial={{ opacity: 0, y: 30, scale: 0.6 }}
                    animate={{
                      opacity: [0, 0.6, 0],
                      y: -90,
                      scale: 1.7,
                      x: (i - 1) * 22,
                    }}
                    transition={{
                      duration: 3.6,
                      delay: 1.6 + i * 0.8,
                      repeat: Infinity,
                      ease: "easeOut",
                    }}
                    className="pointer-events-none absolute left-[44%] top-[14%] h-[22%] w-[12%] rounded-full bg-white/70 blur-2xl"
                  />
                ))}

              {/* Pedestal */}
              <motion.div
                initial={{ opacity: 0, scaleX: reduced ? 1 : 0.5 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{ duration: d(1), delay: t(0.7), ease: "easeOut" }}
                className="absolute left-[22%] top-[63%] h-[13%] w-[56%] rounded-t-[10px] bg-gradient-to-b from-[#FBF1DD] to-[#EBD5AE] shadow-[0_18px_30px_rgba(120,85,30,0.25)]"
              />

              {/* Flowers bloom either side */}
              <motion.div
                initial={{ opacity: 0, scale: reduced ? 1 : 0.2, rotate: -40 }}
                animate={{ opacity: 1, scale: 1, rotate: -12 }}
                transition={{
                  duration: d(1.2),
                  delay: t(1.0),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute left-[8%] top-[47%] h-[28%] w-[28%]"
              >
                <Flower id="l" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: reduced ? 1 : 0.2, rotate: 40 }}
                animate={{ opacity: 1, scale: 1, rotate: 14 }}
                transition={{
                  duration: d(1.2),
                  delay: t(1.15),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute left-[64%] top-[45%] h-[28%] w-[28%]"
              >
                <Flower id="r" />
              </motion.div>

              {/* Bottle */}
              <motion.div
                initial={{
                  opacity: 0,
                  y: reduced ? 0 : 50,
                  scale: reduced ? 1 : 0.92,
                }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: d(1.3),
                  delay: t(0.9),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute left-[33%] top-[17%] aspect-[200/280] w-[34%] drop-shadow-[0_18px_22px_rgba(110,75,25,0.3)]"
              >
                <motion.div
                  aria-hidden="true"
                  animate={
                    reduced ? { opacity: 0.3 } : { opacity: [0.2, 0.55, 0.2] }
                  }
                  transition={
                    reduced
                      ? { duration: 0.3 }
                      : { duration: 3, repeat: Infinity, ease: "easeInOut" }
                  }
                  className="absolute inset-4 rounded-full bg-[#F0C870]/40 blur-2xl"
                />
                <div className="relative h-full w-full">
                  <Bottle />
                </div>
              </motion.div>
            </div>

            {/* Title block */}
            <motion.h1
              initial={{ opacity: 0, y: t(18), letterSpacing: "0.08em" }}
              animate={{ opacity: 1, y: 0, letterSpacing: "0.12em" }}
              transition={{ duration: d(1.2), delay: t(1.7), ease: "easeOut" }}
              style={{ color: INK, fontFamily: SERIF }}
              className="-mt-[2vh] text-5xl font-medium sm:text-7xl"
            >
              NOORE
            </motion.h1>

            <div aria-hidden="true" className="mt-3 flex items-center gap-3">
              <motion.span
                initial={{ width: 0 }}
                animate={{ width: 80 }}
                transition={{ delay: t(2.2), duration: d(0.8) }}
                className="h-px bg-gradient-to-r from-transparent to-[#B08D57]"
              />
              <motion.span
                initial={{ scale: 0, rotate: -90 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: t(2.5), duration: d(0.5) }}
                className="block size-2 rotate-45 bg-[#B08D57]"
              />
              <motion.span
                initial={{ width: 0 }}
                animate={{ width: 80 }}
                transition={{ delay: t(2.2), duration: d(0.8) }}
                className="h-px bg-gradient-to-l from-transparent to-[#B08D57]"
              />
            </div>

            <motion.p
              initial={{ opacity: 0, letterSpacing: "0.15em" }}
              animate={{ opacity: 1, letterSpacing: "0.34em" }}
              transition={{ delay: t(2.5), duration: d(1) }}
              style={{ color: INK, fontFamily: SERIF }}
              className="mt-3 text-[10px] uppercase sm:text-xs"
            >
              The Essence of Elegance
            </motion.p>

            {/* Progress bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: t(2.7) }}
              aria-hidden="true"
              className="mt-6 h-[3px] w-44 overflow-hidden rounded-full bg-[#B08D57]/20 sm:w-56"
            >
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  delay: t(2.7),
                  duration: d(1.5),
                  ease: "easeInOut",
                }}
                className="h-full origin-left rounded-full bg-gradient-to-r from-[#8A6A38] via-[#C9A35F] to-[#E6C98A]"
              />
            </motion.div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85 }}
            transition={{ delay: t(2.9), duration: 0.8 }}
            style={{ color: INK, fontFamily: SERIF }}
            className="absolute bottom-7 px-4 text-center text-[9px] uppercase tracking-[0.34em] sm:text-[10px]"
          >
            Discover Your Signature Scent
          </motion.p>

          <motion.button
            type="button"
            tabIndex={-1}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: t(1.4), duration: d(0.5) }}
            onClick={(e) => {
              e.stopPropagation();
              dismiss();
            }}
            className="absolute right-5 top-5 rounded-full border border-[#B08D57]/40 bg-white/40 px-4 py-1.5 text-[10px] uppercase tracking-[0.25em] text-[#6B5230] backdrop-blur transition hover:bg-white/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D57]"
          >
            Skip
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
