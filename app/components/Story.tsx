'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, animate, useMotionValue, useTransform, type MotionValue } from 'framer-motion';

// Slides-data med lager back/mid/fore och text
// ÄNDRAT (på svenska): Första sliden ("The Golden Age of Confusion") är borttagen. Slides-arrayen börjar nu direkt med "Glam in the Shadows" på index 0, följt av resterande scener uppflyttade ett steg.
const slides = [
  {
    year_place: "1779-Stockholm",
    title: "Glamming in the Shadows",
    text: " Back in the olden days—the second era of Swedish glam, during the reign of King Gustav III, our very own let-them-eat-cake monarch—there were people quietly getting the job done in the background.\nChemists, writers, miners, and other unsung consultants, busy doing the actual heavy lifting, while someone else took the spotlight (and probably the cake).",
    back: '/images/w74_s1_back_hslide_01.jpg',
    mid: ['/images/w74_s1_mid_hslide_01.png'],
    fore: [
      '/images/w74_s1_fore_hslide_01.png'
    ],
  },
  {
    year_place: "1781-Köping",
    title: "Master of Ghost Chemistry",
    text: "One of these humble heroes was Carl Wilhelm Scheele, a quiet, intensely curious, and typically dry-as-they-come Swede. In 1781, he picked up and examined a super cumbersome sample—a rock so heavy it was hard to lift. Unknown substance. Scheele simply journaled the world-unique discovery as “tung sten”—literally, heavy stone in Swedish.\n\nScheele was a simply put specialist in humble understatement. Oxygen, chlorine, manganese, you name it—he’d discover it, journal it, and let someone else accept the standing ovation. The man basically invented ghostwriting, only for chemistry.",
    back: '/images/w74_s2_back_hslide_01.jpg',
    mid: ['/images/w74_s2_mid_hslide_01.png'],
    fore: ['/images/w74_s2_fore_hslide_01.png'],
  },
  {
    year_place: "1882-Zinwald",
    title: "Inside you there are no wolves fighting",
    text: "Imagine being a German tin miner. Deep underground. Total horrible darkness. Sweat, soot, and stench. No fun.\nNow imagine a dark, cursed metal that eats your precious tin and your efforts — like a hungry wolf, frothing at the jaws. Not popular.\n\nWolfram? That’s just German for “the white stuff that accumulates in the corners of an aggravated wolf’s mouth.”\nNuance and Germans: never shall those two meet.",
    back: '/images/w74_s3_back_hslide_01.jpg',
    mid: [
      '/images/w74_s3_mid_hslide_01.png',
    ],
    fore: ['/images/w74_s3_fore_hslide_01.png'],
  },
  {
    year_place: "1783-Bergara",
    title: "¿Dónde está el wolframio?",
    text:
      "Enter, the glory hounds—the Elhuyar brothers of Spain. They saw use in the mysterious stone. Did they call it “tungsten” like Scheele? No. Did they name it for its actual property—“the stuff that ruins tin”? Also no.\n\nNein und nein, mein Schatzi. Instead, they went full proto-Wagner and chose dramatic flair. ¡Sí, sí, sí, señor! Al lobo y a los mineros de Alemania.\n\nEs un mineral llamado wolframio.",
    back: '/images/w74_s4_back_hslide_01.jpg',
    mid: ['/images/w74_s4_mid_hslide_01.png'],
    fore: ['/images/w74_s4_fore_hslide_01.png'],
  },
  {
    year_place: "1869-St. Petersburg",
    title: "Dubya Seventy-four. Period.",
    text: "Enter angry Mendeleev. Fueled by vodka and a inferiority complex the size of Siberia, he was certainly no tsarist favorite —just an angry pleb with wild hair and the kind of OCD bureaucracy you only get after generations of крепостные крестьяне (Russian serfdom).\n\nHe puts it all in a table —every element in its place, every symbol, every number. Period.\n\nW for Wolfram, of course. For maximum confusion and cross-border paperwork. W74. Period.",
    back: '/images/w74_s5_back_hslide_01.jpg',
    mid: ['/images/w74_s5_mid_hslide_01.png'],
    fore: ['/images/w74_s5_fore_hslide_01.png'],
  },
  {
    year_place: "2025-MØ+STHLM",
    title: "Respecting the heavy rock",
    text: `Despite all the drama and international confusion, we rather sympathise with Scheele and those miners —quiet brilliance, honest, blunt, rational, yet quietly emotional about their daily frustrations.

So here we are now, entertain us: a down-to-earth consultancy, a mosquito, crafting pretentious texts, doing your work, while quietly admiring typically Swedish humility.

This is our origin story. 

Heavy stone
Seventy-four
Our libido.
`,
    back: '/images/w74_s6_back_hslide_01.jpg',
    mid: [
      '/images/w74_s6_mid_hslide_01.png',
      '/images/w74_s6_mid_hslide_02.png',
      '/images/w74_s6_mid_hslide_03.png',
    ],
    fore: ['/images/w74_s6_fore_hslide_01.png'],
  },
];


type Slide = (typeof slides)[number];
type Dir = 1 | -1; // 1 = nästa (glider åt vänster), -1 = föregående

// Hur en slide deltar just nu:
// 'static'  ligger stilla, på 0 (aktuell) eller ±100vw (grannar som väntar utanför bild)
// 'out'     glider ut under en övergång
// 'in'      glider in under en övergång
type Role = 'static' | 'out' | 'in';

const DURATION = 1; // sekunder
const EASE: [number, number, number, number] = [0.65, 0, 0.35, 1]; // mjuk start och mjuk inbromsning

// Parallax per lager i vw, dubbelt så stor som i originalet. Bakgrunden följer sin slide,
// eftersom en egen rörelse blottar slidens kant som en mörk springa mitt i övergången.
const PARALLAX = (idx: number) => ({ fore: -16, mid: idx === 1 || idx === 2 ? 16 : 12 });

// Texten delas upp en gång, inte vid varje rendering
function renderText(text: string) {
  const result: React.ReactNode[] = [];
  const blocks = text.split(/\n{2,}/);
  blocks.forEach((block, i) => {
    if (block.trim() !== '') {
      block.split('\n').forEach((line, j) => {
        if (line.trim() !== '') {
          result.push(
            <p key={`p-${i}-${j}`} className="text-xs md:text-base font-mono text-white drop-shadow-xl text-left">
              {line}
            </p>
          );
        }
      });
    }
    if (i < blocks.length - 1) result.push(<br key={`br-${i}`} />);
  });
  return result;
}
const slideTexts = slides.map((s) => renderText(s.text));

const wrap = (i: number) => (i + slides.length) % slides.length;

export default function Story() {
  const [current, setCurrent] = useState(0);
  // Pågående övergång: från, till och riktning. null när bildspelet står still.
  const [transition, setTransition] = useState<{ from: number; to: number; dir: Dir } | null>(null);
  // Sant när sektionen närmar sig skärmen; då hämtas grannbilderna i förväg
  const [near, setNear] = useState(false);
  // Falskt under en övergång och en kort stund efter; då väntar nya grannbilder med att laddas
  const [settled, setSettled] = useState(true);

  // Övergångens förlopp 0 till 1. Uppdateras direkt i DOM:en av framer-motion,
  // så React behöver inte rendera om sidan för varje bildruta.
  const progress = useMotionValue(0);
  const sectionRef = useRef<HTMLElement>(null);
  // Slides vars bilder redan har monterats; de avmonteras aldrig så att de slipper laddas om
  const loaded = useRef(new Set<number>());

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: '150% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const go = (dir: Dir) => {
    if (transition) return;
    setSettled(false);
    progress.jump(0);
    setTransition({ from: current, to: wrap(current + dir), dir });
  };

  // Animationen startar när React har satt rollerna 'in' och 'out'
  useEffect(() => {
    if (!transition) return;
    const controls = animate(progress, 1, {
      duration: DURATION,
      ease: EASE,
      onComplete: () => {
        // Slutläget för 'in' och 'out' är exakt samma som de nya viloplatserna,
        // så rollbytet syns inte. progress nollställs först vid nästa övergång.
        setCurrent(transition.to);
        setTransition(null);
        window.setTimeout(() => setSettled(true), 350);
      },
    });
    return () => controls.stop();
  }, [transition, progress]);

  // Aktuell slide och dess två grannar finns alltid på plats (grannarna utanför bild),
  // så att bilderna är hämtade och avkodade innan någon klickar.
  const neighbours = new Set([current, wrap(current + 1), wrap(current - 1)]);

  return (
    <section ref={sectionRef} className="relative w-screen h-screen overflow-hidden bg-black select-none z-20">
      <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/40 to-black/90 z-10" />
      <div className="relative w-full h-full overflow-hidden">
        {slides.map((slide, idx) => {
          if (!neighbours.has(idx) && !(transition && (idx === transition.from || idx === transition.to))) return null;

          let role: Role = 'static';
          let dir: Dir = 1;
          if (transition && idx === transition.from) { role = 'out'; dir = transition.dir; }
          else if (transition && idx === transition.to) { role = 'in'; dir = transition.dir; }

          // Viloplats: aktuell på 0, nästa till höger, föregående till vänster
          const rest = idx === current ? 0 : idx === wrap(current + 1) ? 100 : -100;
          // Bilder som redan visas eller är på väg in laddas alltid. En ny granne väntar tills
          // rörelsen är klar, så att hämtning och avkodning inte stjäl bildrutor från övergången.
          const involved = idx === current || (transition && (idx === transition.from || idx === transition.to));
          const loadImages = Boolean(involved) || (near && settled) || loaded.current.has(idx);
          if (loadImages) loaded.current.add(idx);

          return (
            <SlideView
              key={idx}
              slide={slide}
              idx={idx}
              text={slideTexts[idx]}
              role={role}
              dir={dir}
              rest={rest}
              progress={progress}
              loadImages={loadImages}
              eager={near}
            />
          );
        })}
      </div>

      <button
        onClick={() => go(-1)}
        aria-label="Föregående slide"
        className="absolute z-50 flex items-center justify-center aspect-square w-icon-btn h-icon-btn md:w-icon-btn-lg md:h-icon-btn-lg bg-black/40 opacity-80 hover:opacity-100 cursor-pointer select-none outline-none
          max-md:top-[85%] max-md:left-4 md:top-1/2 md:left-0
          -translate-y-1/2"
        style={{ WebkitTapHighlightColor: 'transparent' }}
      >
        <span className="text-tungstenOrange text-[6rem] flex items-center justify-center w-full h-full leading-none mx-auto">‹</span>
      </button>
      <button
        onClick={() => go(1)}
        aria-label="Nästa slide"
        className="absolute z-50 flex items-center justify-center aspect-square w-icon-btn h-icon-btn md:w-icon-btn-lg md:h-icon-btn-lg bg-black/40 opacity-80 hover:opacity-100 cursor-pointer select-none outline-none
          max-md:top-[85%] max-md:right-4 md:top-1/2 md:right-0
          -translate-y-1/2"
        style={{ WebkitTapHighlightColor: 'transparent' }}
      >
        <span className="text-tungstenOrange text-[6rem] flex items-center justify-center w-full h-full leading-none mx-auto">›</span>
      </button>
    </section>
  );
}

function SlideView({
  slide,
  idx,
  text,
  role,
  dir,
  rest,
  progress,
  loadImages,
  eager,
}: {
  slide: Slide;
  idx: number;
  text: React.ReactNode[];
  role: Role;
  dir: Dir;
  rest: number;
  progress: MotionValue<number>;
  loadImages: boolean;
  eager: boolean;
}) {
  const px = PARALLAX(idx);

  // Framer-motion behåller den första versionen av funktionerna nedan,
  // därför läses roll och riktning via en referens som alltid är aktuell.
  const st = useRef({ role, dir, rest });
  st.current = { role, dir, rest };

  // Hela slidens förskjutning i vw
  const x = useTransform(progress, (p) => {
    const { role, dir, rest } = st.current;
    return role === 'out' ? `${-dir * 100 * p}vw` : role === 'in' ? `${dir * 100 * (1 - p)}vw` : `${rest}vw`;
  });
  // Lagrens parallax: ut-sliden glider isär mot slutet, in-sliden landar på 0
  const layer = (amount: number) => (p: number) => {
    const { role, dir } = st.current;
    return role === 'out' ? `${amount * p * dir}vw` : role === 'in' ? `${amount * (1 - p) * dir}vw` : '0vw';
  };
  const midX = useTransform(progress, layer(px.mid));
  const foreX = useTransform(progress, layer(px.fore));

  const moving = role !== 'static';

  // Avkoda bilden direkt när den laddats, så att första bildrutan i övergången inte väntar på det
  const decode = (e: React.SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.decode?.().catch(() => {});
  };

  const img = (src: string, alt: string, z: number) => (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="100vw"
      className="object-cover"
      style={{ zIndex: z, pointerEvents: 'none' }}
      loading={eager ? 'eager' : 'lazy'}
      onLoad={decode}
    />
  );

  return (
    <motion.div
      className="absolute top-0 left-0 w-screen h-screen select-none overflow-hidden"
      style={{ x, zIndex: 20, willChange: moving ? 'transform' : 'auto' }}
      aria-hidden={rest !== 0 && !moving}
    >
      {loadImages && slide.back && img(slide.back, slide.title + ' back', 10)}
      {loadImages &&
        slide.mid.map((src, i) => (
          <motion.div key={`mid-${i}`} className="absolute inset-0" style={{ x: midX, zIndex: 20 + i }}>
            {img(src, slide.title + ` mid ${i + 1}`, 0)}
          </motion.div>
        ))}
      {loadImages &&
        slide.fore.map((src, i) => (
          <motion.div key={`fore-${i}`} className="absolute inset-0" style={{ x: foreX, zIndex: 30 + i }}>
            {img(src, slide.title + ` fore ${i + 1}`, 0)}
          </motion.div>
        ))}

      <div className="absolute inset-0 flex flex-col justify-center items-start" style={{ zIndex: 200 }}>
        <div className="w-full px-4 md:mx-auto md:max-w-xl text-center">
          <div className={`inline-block rounded-lg px-6 py-4 ${idx === 2 || idx === 5 ? 'bg-black/70' : 'bg-black/40'}`}>
            <h2 className="font-jetbrains text-2xl md:text-3xl uppercase mb-4 tracking-wider drop-shadow-xl text-left">
              <span className="text-white text-base md:text-lg lg:text-2xl uppercase block">{slide.year_place}</span>
              <span className="text-tungstenOrange uppercase block">{slide.title}</span>
            </h2>
            <div className="space-y-4">{text}</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
