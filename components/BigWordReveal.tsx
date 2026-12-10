"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Placeholder from "./Placeholder";

type Props = {
  word: string;
  media: { src: string; alt: string };
  floating?: { src: string; alt: string }[];
};

/**
 * Bloque de scroll: una palabra gigante en serif con una imagen central que
 * se encoge y deja ver la palabra, mientras fotos pequeñas flotan en parallax.
 */
export default function BigWordReveal({ word, media, floating = [] }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const scale = useTransform(scrollYProgress, [0, 0.55], [1, 0.0]);
  const opacity = useTransform(scrollYProgress, [0.35, 0.55], [1, 0]);
  const wordScale = useTransform(scrollYProgress, [0, 0.6], [0.92, 1]);
  const yA = useTransform(scrollYProgress, [0, 1], ["30%", "-120%"]);
  const yB = useTransform(scrollYProgress, [0, 1], ["60%", "-80%"]);
  const yC = useTransform(scrollYProgress, [0, 1], ["90%", "-160%"]);
  const ys = [yA, yB, yC];
  const spots = [
    "left-[8%] top-[8%] w-[22vw] max-w-[180px]",
    "right-[8%] top-[28%] w-[16vw] max-w-[140px]",
    "left-[18%] bottom-[4%] w-[18vw] max-w-[160px]",
  ];

  if (reduce) {
    return (
      <section className="px-5 py-24 md:px-8">
        <p className="display text-center text-[length:var(--text-giant)] leading-[1]">{word}</p>
        <Placeholder src={media.src} alt={media.alt} className="mx-auto mt-10 aspect-[16/10] w-full max-w-4xl" />
      </section>
    );
  }

  return (
    <section ref={ref} className="relative h-[260vh]">
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
        <motion.p
          style={{ scale: wordScale }}
          className="display select-none whitespace-nowrap text-center text-[length:var(--text-giant)] leading-[var(--text-giant--line-height)] tracking-[var(--text-giant--letter-spacing)]"
        >
          {word}
        </motion.p>

        <motion.div
          style={{ scale, opacity }}
          className="absolute aspect-[16/10] w-[min(88vw,980px)] origin-center"
        >
          <Placeholder src={media.src} alt={media.alt} className="h-full w-full" />
        </motion.div>

        {floating.slice(0, 3).map((f, i) => (
          <motion.div key={f.src + i} style={{ y: ys[i] }} className={`absolute aspect-[3/4] ${spots[i]}`}>
            <Placeholder src={f.src} alt={f.alt} className="h-full w-full" toneColor={["var(--yellow)", "var(--lavender)", "var(--coral)"][i]} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
