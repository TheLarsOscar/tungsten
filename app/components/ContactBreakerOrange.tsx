'use client';

import LazyVideo from './LazyVideo';

// Orange videoband mellan sektionerna. Videon laddas och spelar bara när bandet är nära skärmen.
export default function ContactBreakerOrange() {
  return (
    <section className="relative h-[100px] flex items-center font-jetbrains uppercase text-left text-[28px] text-white pl-[16.6667%] overflow-hidden">
      <LazyVideo
        src="/background/bg-red-orange.mp4"
        className="absolute inset-0 w-full h-full object-cover z-0"
      />
    </section>
  );
}
