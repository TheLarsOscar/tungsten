'use client';

import Break1 from './components/Break1';
import Break2 from './components/Break2';
import Break3 from './components/Break3';
import Break4 from './components/Break4';
import Break5 from './components/Break5';
import Break6 from './components/Break6';
import Hero from './components/Hero';
import Contact from './components/Contact';
import Studio from './components/Studio';
import Operators from './components/Operators';
import Work from './components/Work';
import Story from './components/Story';

export default function Home() {
  return (
    <main className="font-jetbrains bg-black text-white">
      <section id="home" className="relative z-10">
        <Hero />
      </section>
      <section>
        <Break3 />
      </section>
      <section id="the-studio" className="relative z-10 -mt-[200px]">
        <Studio />
      </section>
      <section>
        <Break3 />
      </section>
      <section id="story" className="relative z-10 -mt-[200px]">
        <Story />
      </section>
      <section id="people" className="relative z-10 -mt-[200px]">
        <Operators />
      </section>
      <section>
        <Break3 />
      </section>
      <section id="our-work" className="relative z-10 -mt-[200px]">
        <Work />
      </section>
      <section>
        <Break3 />
      </section>
      <section id="contact" className="relative z-10 -mt-[200px]">
        <Contact />
      </section>
    </main>
  );
}