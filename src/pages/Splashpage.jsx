import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];
const MIN_SHOW_MS = 2800; // always visible at least this long, so the logo animation can finish
const MAX_SHOW_MS = 4000; // never longer than this, even on very slow internet

/**
 * Opening logo screen: the Dream Shine flame logo drawing itself, "Dream Shine / CANDLES"
 * and a gold line drawing underneath — then the screen wipes away top → bottom.
 * Shows on initial page open / browser refresh (moving between pages does not re-show it).
 */
export default function SplashPage() {
    const reduceMotion = useReducedMotion();
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        if (!visible) return;
        document.body.style.overflow = "hidden"; // no scrolling behind the splash

        const started = Date.now();
        let done = false;
        let hideTimer;
        const finish = () => {
            if (done) return;
            done = true;
            const wait = Math.max(0, MIN_SHOW_MS - (Date.now() - started));
            hideTimer = setTimeout(() => {
                setVisible(false);
            }, wait);
        };

        // hide once the page (images included) has loaded, or after MAX_SHOW_MS
        if (document.readyState === "complete") finish();
        else window.addEventListener("load", finish, { once: true });
        const safety = setTimeout(finish, MAX_SHOW_MS);

        return () => {
            window.removeEventListener("load", finish);
            clearTimeout(safety);
            clearTimeout(hideTimer);
            document.body.style.overflow = "";
        };
    }, [visible]);

    // give scrolling back once it's gone
    useEffect(() => {
        if (!visible) document.body.style.overflow = "";
    }, [visible]);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    key="splash"
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-espresso"
                    // Closing: the dark screen wipes away from TOP to BOTTOM,
                    // uncovering the homepage from the top down (like Urbio).
                    initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
                    exit={{ clipPath: "inset(100% 0% 0% 0%)" }}
                    transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.25 }}
                    role="status"
                    aria-label="Loading Dream Shine Candles"
                >
                    {/* warm glow */}
                    <span className="pointer-events-none absolute h-72 w-72 rounded-full bg-caramel/20 blur-3xl" aria-hidden="true" />

                    <motion.div
                        className="relative flex flex-col items-center"
                        // logo fades out first, just before the wipe starts
                        exit={{ y: 16, opacity: 0 }}
                        transition={{ duration: 0.4, ease }}
                    >
                        {/* Dream Shine flame logo — draws itself, then the sparkle twinkles */}
                        <motion.div
                            className="relative flex items-center justify-center"
                            aria-hidden="true"
                            animate={reduceMotion ? undefined : { rotate: [0, -1.5, 1.2, -0.8, 0] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.6 }}
                        >
                            {/* soft glow behind, gently pulsing */}
                            <motion.span
                                className="absolute h-36 w-36 rounded-full bg-gold/25 blur-2xl"
                                initial={{ opacity: 0, scale: 0.6 }}
                                animate={{ opacity: [0, 0.9, 0.6, 0.9], scale: 1 }}
                                transition={{ duration: 2.4, delay: 0.5, ease: "easeOut" }}
                            />
                            <svg viewBox="0 0 200 260" className="relative h-28 w-auto sm:h-32">
                                <defs>
                                    <linearGradient id="splash-gold" x1="0" y1="0" x2="0.35" y2="1">
                                        <stop offset="0" stopColor="#F7DDA2" />
                                        <stop offset="0.45" stopColor="#E2BA72" />
                                        <stop offset="1" stopColor="#B98A45" />
                                    </linearGradient>
                                    <radialGradient id="splash-star" cx="0.5" cy="0.5" r="0.5">
                                        <stop offset="0" stopColor="#FFF1D2" />
                                        <stop offset="1" stopColor="#D4A85C" />
                                    </radialGradient>
                                </defs>
                                <g fill="none" stroke="url(#splash-gold)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
                                    {/* outer flame draws first */}
                                    <motion.path
                                        d="M100 248 C52 248 22 212 26 168 C30 120 80 94 92 16 C116 46 128 76 118 106 C132 94 146 84 150 66 C178 104 184 148 176 182 C168 226 136 248 100 248 Z"
                                        initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
                                        animate={{ pathLength: 1, opacity: 1 }}
                                        transition={{ pathLength: { duration: 1.3, ease: "easeInOut" }, opacity: { duration: 0.2 } }}
                                    />
                                    {/* inner flame draws next */}
                                    <motion.path
                                        d="M34 184 C48 226 94 238 124 226 C144 217 145 194 138 176 C129 156 108 146 104 120 C94 146 70 158 69 184 C68 198 76 206 86 210"
                                        initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
                                        animate={{ pathLength: 1, opacity: 1 }}
                                        transition={{ pathLength: { duration: 1.1, ease: "easeInOut", delay: 0.6 }, opacity: { duration: 0.2, delay: 0.6 } }}
                                    />
                                </g>
                                {/* sparkle pops in, then keeps twinkling */}
                                <motion.path
                                    d="M104 168 C106 180 109 183 121 185 C109 187 106 190 104 202 C102 190 99 187 87 185 C99 183 102 180 104 168 Z"
                                    fill="url(#splash-star)"
                                    style={{ transformOrigin: "104px 185px", transformBox: "view-box" }}
                                    initial={reduceMotion ? false : { scale: 0, rotate: -90, opacity: 0 }}
                                    animate={
                                        reduceMotion
                                            ? undefined
                                            : { scale: [0, 1.3, 1, 1.2, 1], rotate: [-90, 0, 0, 0, 0], opacity: [0, 1, 1, 0.75, 1] }
                                    }
                                    transition={{ duration: 2.2, delay: 1.4, ease: "easeOut", repeat: Infinity, repeatDelay: 0.4 }}
                                />
                            </svg>
                        </motion.div>

                        {/* name */}
                        <motion.p
                            initial={{ opacity: 0, letterSpacing: "0.5em" }}
                            animate={{ opacity: 1, letterSpacing: "0.32em" }}
                            transition={{ duration: 1.1, delay: 1.1, ease }}
                            className="mt-7 pl-[0.32em] font-display text-2xl uppercase text-ivory sm:text-3xl"
                        >
                            Dream Shine
                        </motion.p>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.8, delay: 1.4 }}
                            className="mt-2 pl-[0.5em] text-[11px] uppercase tracking-[0.5em] text-gold"
                        >
                            Candles
                        </motion.p>

                        {/* gold line drawing from the middle outwards */}
                        <motion.span
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 1.1, delay: 1.5, ease }}
                            className="mt-5 h-px w-40 origin-center bg-gradient-to-r from-transparent via-gold to-transparent"
                            aria-hidden="true"
                        />
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}