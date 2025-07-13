'use client';

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function ContactBreakerOrange() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  return (
    <section
      ref={ref}
      className="relative h-[300px] mb-breaker-gap flex items-center font-jetbrains uppercase text-left text-[28px] text-white pl-[16.6667%] overflow-hidden ring-1 ring-black/10"
    >
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <motion.img
          src="/images/Blade1.webp"
          alt="Break 1"
          className="w-full h-full object-cover"
          style={{ y, objectPosition: "0% 94%" }}
        />
      </div>
      <div className="pointer-events-none absolute inset-0 z-10 shadow-[inset_0_8px_24px_0_rgba(24,24,28,0.85)]" />
    </section>
  );
}