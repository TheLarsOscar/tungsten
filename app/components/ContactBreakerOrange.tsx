'use client';

export default function ContactBreakerOrange() {
  return (
    <section className="relative h-[100px] mb-breaker-gap flex items-center font-jetbrains uppercase text-left text-[28px] text-white pl-[16.6667%] overflow-hidden ring-1 ring-black/10">
      <video
        className="absolute inset-0 w-full h-full object-cover z-0"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="/background/bg-red-orange.mp4" type="video/mp4" />
      </video>
      <div className="pointer-events-none absolute inset-0 z-10 shadow-[inset_0_8px_24px_0_rgba(24,24,28,0.85)]" />
    </section>
  );
}