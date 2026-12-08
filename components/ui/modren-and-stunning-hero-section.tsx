'use client';

import React, { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const svgToDataUri = (svg: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(svg.replace(/\s+/g, " ").trim())}`;

/**
 * Editorial fashion-illustration SVG characters celebrating Afro & curly hair
 * textures with layered curl highlights, satin bonnets, braids & gold accents
 * in AfroBella's palette (#381D23, #A3324E, #B84E68, #D94F70, #E8D5CE, #D97706).
 */
const AFRO_PEEPS: string[] = [
  // 1. 4C Halo Afro Crown + Coiled Highlights + Gold Hoops
  svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 162" fill="none">
      <circle cx="60" cy="43" r="34" fill="#1D0E11"/>
      <circle cx="33" cy="34" r="14" fill="#1D0E11"/>
      <circle cx="87" cy="34" r="14" fill="#1D0E11"/>
      <circle cx="60" cy="15" r="16" fill="#1D0E11"/>
      <circle cx="30" cy="54" r="12" fill="#1D0E11"/>
      <circle cx="90" cy="54" r="12" fill="#1D0E11"/>
      <path d="M36 28c4-6 12-10 20-10M68 18c8 1 15 6 18 13M31 48c0-5 2-10 5-13" stroke="#422227" stroke-width="2.5" stroke-linecap="round"/>
      <ellipse cx="60" cy="51" rx="15" ry="18.5" fill="#6F4130"/>
      <path d="M51 47c1.5-1.2 3.5-1.2 5 0M64 47c1.5-1.2 3.5-1.2 5 0" stroke="#2B1418" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M55 59c3 2.2 7 2.2 10 0" stroke="#4B2521" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="43.5" cy="58" r="5" stroke="#D97706" stroke-width="2" fill="none"/>
      <circle cx="76.5" cy="58" r="5" stroke="#D97706" stroke-width="2" fill="none"/>
      <rect x="54.5" y="67" width="11" height="14" rx="5" fill="#6F4130"/>
      <path d="M35 92c1-10 10-15 25-15s24 5 25 15l5 58H30l5-58z" fill="#A3324E"/>
      <path d="M44 78l16 18 16-18" stroke="#FAF5EF" stroke-width="2" stroke-linejoin="round" fill="none"/>
      <rect x="44" y="148" width="10" height="12" rx="4" fill="#381D23"/>
      <rect x="66" y="148" width="10" height="12" rx="4" fill="#381D23"/>
    </svg>
  `),

  // 2. High Afro Puff + Knotted Satin Scarf
  svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 162" fill="none">
      <circle cx="60" cy="22" r="22" fill="#211014"/>
      <circle cx="43" cy="18" r="11" fill="#211014"/>
      <circle cx="77" cy="18" r="11" fill="#211014"/>
      <circle cx="60" cy="10" r="10" fill="#211014"/>
      <path d="M46 14c5-4 12-5 18-3M66 14c5 2 8 6 9 10" stroke="#4A272D" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M43 39c6-6 28-6 34 0" stroke="#D94F70" stroke-width="6.5" stroke-linecap="round"/>
      <circle cx="60" cy="34" r="4.5" fill="#E8D5CE"/>
      <path d="M57 36l-8 8M63 36l8 8" stroke="#D94F70" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="60" cy="54" rx="14.5" ry="18" fill="#8C5843"/>
      <path d="M52 50c1.5-1 3-1 4.5 0M63.5 50c1.5-1 3-1 4.5 0" stroke="#2B1418" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M55.5 61c2.8 2 6.2 2 9 0" stroke="#5A2F29" stroke-width="1.5" stroke-linecap="round"/>
      <rect x="54.5" y="69" width="11" height="13" rx="5" fill="#8C5843"/>
      <path d="M36 93c1-10 10-14 24-14s23 4 24 14l6 57H30l6-57z" fill="#E8D5CE"/>
      <path d="M37 97c10 7 36 7 46 0" stroke="#A3324E" stroke-width="2.5" fill="none"/>
      <rect x="45" y="148" width="10" height="12" rx="4" fill="#381D23"/>
      <rect x="65" y="148" width="10" height="12" rx="4" fill="#381D23"/>
    </svg>
  `),

  // 3. Gorro de Satín Doble Faz Reversible (Pleated Bonnet)
  svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 162" fill="none">
      <path d="M24 46c0-22 16-36 36-36s36 14 36 36c0 11-5 19-12 24H36c-7-5-12-13-12-24z" fill="#D94F70"/>
      <path d="M30 39c8-18 52-18 60 0M36 28c12-12 36-12 48 0" stroke="#FBCFE8" stroke-width="2" stroke-linecap="round" opacity="0.65"/>
      <rect x="39" y="41" width="42" height="7.5" rx="3.75" fill="#E8D5CE"/>
      <ellipse cx="60" cy="57" rx="14.5" ry="17" fill="#7B4836"/>
      <path d="M52 53c1.5-1 3-1 4.5 0M63.5 53c1.5-1 3-1 4.5 0" stroke="#241114" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M55 63c3 2.2 7 2.2 10 0" stroke="#4D2420" stroke-width="1.5" stroke-linecap="round"/>
      <rect x="54.5" y="71" width="11" height="13" rx="5" fill="#7B4836"/>
      <path d="M36 94c1-10 10-14 24-14s23 4 24 14l5 56H31l5-56z" fill="#381D23"/>
      <path d="M46 81c4 5 24 5 28 0" stroke="#E8D5CE" stroke-width="2" stroke-linecap="round"/>
      <rect x="45" y="148" width="10" height="12" rx="4" fill="#A3324E"/>
      <rect x="65" y="148" width="10" height="12" rx="4" fill="#A3324E"/>
    </svg>
  `),

  // 4. Twin Afro Puffs + Layered Curls
  svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 162" fill="none">
      <circle cx="33" cy="29" r="16.5" fill="#1F0F12"/>
      <circle cx="87" cy="29" r="16.5" fill="#1F0F12"/>
      <circle cx="26" cy="23" r="8" fill="#1F0F12"/>
      <circle cx="94" cy="23" r="8" fill="#1F0F12"/>
      <circle cx="60" cy="45" r="17" fill="#1F0F12"/>
      <path d="M27 25c3-5 9-7 14-5M79 20c5-2 11 0 14 5" stroke="#47242A" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="60" cy="54" rx="14.5" ry="18" fill="#A56C52"/>
      <path d="M52 50c1.5-1 3-1 4.5 0M63.5 50c1.5-1 3-1 4.5 0" stroke="#2B1418" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M55.5 61c2.8 2 6.2 2 9 0" stroke="#6E3930" stroke-width="1.5" stroke-linecap="round"/>
      <circle cx="44" cy="58" r="3.2" fill="#D97706"/>
      <circle cx="76" cy="58" r="3.2" fill="#D97706"/>
      <rect x="54.5" y="69" width="11" height="13" rx="5" fill="#A56C52"/>
      <path d="M35 93c1-10 10-14 25-14s24 4 25 14l7 57H28l7-57z" fill="#B84E68"/>
      <rect x="45" y="148" width="10" height="12" rx="4" fill="#381D23"/>
      <rect x="65" y="148" width="10" height="12" rx="4" fill="#381D23"/>
    </svg>
  `),

  // 5. Defined 3C/4A Cascading Curls + Cream Coat
  svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 162" fill="none">
      <circle cx="60" cy="35" r="22" fill="#281418"/>
      <circle cx="38" cy="46" r="13" fill="#281418"/>
      <circle cx="82" cy="46" r="13" fill="#281418"/>
      <circle cx="33" cy="63" r="11.5" fill="#281418"/>
      <circle cx="87" cy="63" r="11.5" fill="#281418"/>
      <circle cx="37" cy="79" r="9.5" fill="#281418"/>
      <circle cx="83" cy="79" r="9.5" fill="#281418"/>
      <path d="M36 45c-4 6-4 14 0 20M84 45c4 6 4 14 0 20" stroke="#4D292F" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="60" cy="53" rx="14.5" ry="18" fill="#945D47"/>
      <path d="M52 49c1.5-1 3-1 4.5 0M63.5 49c1.5-1 3-1 4.5 0" stroke="#281418" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M55.5 60c2.8 2 6.2 2 9 0" stroke="#61312A" stroke-width="1.5" stroke-linecap="round"/>
      <rect x="54.5" y="68" width="11" height="13" rx="5" fill="#945D47"/>
      <path d="M37 92c1-10 9-14 23-14s22 4 23 14l5 58H32l5-58z" fill="#F5ECE1" stroke="#E8D5CE" stroke-width="2"/>
      <path d="M50 82v68M70 82v68" stroke="#D4BDB5" stroke-width="1.5"/>
      <rect x="45" y="148" width="10" height="12" rx="4" fill="#A3324E"/>
      <rect x="65" y="148" width="10" height="12" rx="4" fill="#A3324E"/>
    </svg>
  `),

  // 6. Box Braids / Fulani Braids with Gold Cuffs
  svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 162" fill="none">
      <circle cx="60" cy="38" r="20" fill="#1E0E11"/>
      <rect x="35" y="42" width="7" height="52" rx="3.5" fill="#1E0E11"/>
      <rect x="43" y="48" width="6.5" height="48" rx="3.2" fill="#2A1519"/>
      <rect x="78" y="42" width="7" height="52" rx="3.5" fill="#1E0E11"/>
      <rect x="70.5" y="48" width="6.5" height="48" rx="3.2" fill="#2A1519"/>
      <rect x="35" y="70" width="7" height="3.5" rx="1.5" fill="#D97706"/>
      <rect x="78" y="70" width="7" height="3.5" rx="1.5" fill="#D97706"/>
      <rect x="43" y="78" width="6.5" height="3.5" rx="1.5" fill="#D97706"/>
      <rect x="70.5" y="78" width="6.5" height="3.5" rx="1.5" fill="#D97706"/>
      <ellipse cx="60" cy="52" rx="14.5" ry="18" fill="#6F4130"/>
      <path d="M52 48c1.5-1 3-1 4.5 0M63.5 48c1.5-1 3-1 4.5 0" stroke="#1E0E11" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M55.5 59c2.8 2 6.2 2 9 0" stroke="#47221E" stroke-width="1.5" stroke-linecap="round"/>
      <rect x="54.5" y="67" width="11" height="14" rx="5" fill="#6F4130"/>
      <path d="M36 92c1-10 10-14 24-14s23 4 24 14l5 58H31l5-58z" fill="#88243D"/>
      <rect x="45" y="148" width="10" height="12" rx="4" fill="#381D23"/>
      <rect x="65" y="148" width="10" height="12" rx="4" fill="#381D23"/>
    </svg>
  `),

  // 7. Bantu Knots Crown + Statement Gold Hoops
  svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 162" fill="none">
      <circle cx="60" cy="22" r="9.5" fill="#211014"/>
      <circle cx="42" cy="29" r="8.5" fill="#211014"/>
      <circle cx="78" cy="29" r="8.5" fill="#211014"/>
      <circle cx="35" cy="45" r="7.5" fill="#211014"/>
      <circle cx="85" cy="45" r="7.5" fill="#211014"/>
      <ellipse cx="60" cy="51" rx="15" ry="18.5" fill="#744232"/>
      <path d="M52 47c1.5-1 3-1 4.5 0M63.5 47c1.5-1 3-1 4.5 0" stroke="#211014" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M55.5 58c2.8 2 6.2 2 9 0" stroke="#4D2420" stroke-width="1.5" stroke-linecap="round"/>
      <circle cx="42.5" cy="57" r="5.5" stroke="#F59E0B" stroke-width="2" fill="none"/>
      <circle cx="77.5" cy="57" r="5.5" stroke="#F59E0B" stroke-width="2" fill="none"/>
      <rect x="54.5" y="67" width="11" height="14" rx="5" fill="#744232"/>
      <path d="M36 91c1-10 10-14 24-14s23 4 24 14l6 59H30l6-59z" fill="#A3324E"/>
      <rect x="45" y="148" width="10" height="12" rx="4" fill="#381D23"/>
      <rect x="65" y="148" width="10" height="12" rx="4" fill="#381D23"/>
    </svg>
  `),

  // 8. Tapered Curly Fro + Cacao Linen Blazer
  svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 162" fill="none">
      <path d="M37 46c0-18 10-31 23-31s23 13 23 31c0 4-2 8-4 10H41c-2-2-4-6-4-10z" fill="#1E0E11"/>
      <circle cx="47" cy="21" r="8.5" fill="#1E0E11"/>
      <circle cx="60" cy="17" r="9.5" fill="#1E0E11"/>
      <circle cx="73" cy="21" r="8.5" fill="#1E0E11"/>
      <path d="M46 21c4-3 10-4 15-3" stroke="#47252B" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="60" cy="53" rx="14.5" ry="18" fill="#5C3426"/>
      <rect x="54.5" y="68" width="11" height="14" rx="5" fill="#5C3426"/>
      <path d="M34 92c1-10 11-14 26-14s25 4 26 14l4 58H30l4-58z" fill="#381D23"/>
      <path d="M51 79l9 20 9-20" fill="#FAF5EF"/>
      <rect x="44" y="148" width="11" height="12" rx="4" fill="#1E0E11"/>
      <rect x="65" y="148" width="11" height="12" rx="4" fill="#1E0E11"/>
    </svg>
  `),

  // 9. Pineapple Updo (Piña Nocturna) + Satin Scrunchie
  svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 162" fill="none">
      <circle cx="60" cy="18" r="14" fill="#241216"/>
      <circle cx="45" cy="22" r="11" fill="#241216"/>
      <circle cx="75" cy="22" r="11" fill="#241216"/>
      <circle cx="51" cy="11" r="9.5" fill="#241216"/>
      <circle cx="69" cy="11" r="9.5" fill="#241216"/>
      <path d="M48 16c4-4 10-5 15-3" stroke="#4C282F" stroke-width="2" stroke-linecap="round"/>
      <rect x="48" y="29" width="24" height="7" rx="3.5" fill="#D94F70"/>
      <ellipse cx="60" cy="53" rx="14.5" ry="18" fill="#8D5640"/>
      <path d="M52 49c1.5-1 3-1 4.5 0M63.5 49c1.5-1 3-1 4.5 0" stroke="#241216" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M55.5 60c2.8 2 6.2 2 9 0" stroke="#5E322B" stroke-width="1.5" stroke-linecap="round"/>
      <rect x="54.5" y="68" width="11" height="14" rx="5" fill="#8D5640"/>
      <path d="M36 92c1-10 10-14 24-14s23 4 24 14l5 58H31l5-58z" fill="#D94F70"/>
      <rect x="45" y="148" width="10" height="12" rx="4" fill="#381D23"/>
      <rect x="65" y="148" width="10" height="12" rx="4" fill="#381D23"/>
    </svg>
  `),
];

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0" aria-hidden="true">
    <path
      d="M5 12h14M13 6l6 6-6 6"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export interface ModernHeroSectionProps {
  eyebrow?: string;
  headline?: React.ReactNode;
  headlineAccent?: string;
  description?: string;
  rotatingWords?: string[];
  primaryCta?: {
    label: string;
    href?: string;
    onClick?: () => void;
  };
  secondaryCta?: {
    label: string;
    href?: string;
    onClick?: () => void;
  };
  composer?: {
    heading?: string;
    subheading?: string;
    prefix?: string;
    buttonText?: string;
    onAction?: (word: string) => void;
  };
  bottomContent?: React.ReactNode;
  theme?: "dark" | "rose-chic";
  className?: string;
}

export const Component = ({
  eyebrow,
  headline,
  headlineAccent,
  description,
  rotatingWords,
  primaryCta,
  secondaryCta,
  composer,
  bottomContent,
  theme = "rose-chic",
  className,
}: ModernHeroSectionProps) => {
  const crowdRef = useRef<HTMLDivElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const isChic = theme === "rose-chic";
  const wordsKey = rotatingWords?.join("|") ?? "";

  const things = useMemo(() => {
    if (rotatingWords && rotatingWords.length > 0) return rotatingWords;
    return isChic
      ? [
          "tu corona rizada",
          "tu definición sin frizz",
          "tu gorro de satín",
          "tu ritual de nutrición",
          "tus rizos 3A a 4C",
          "tu melena afro libre",
        ]
      : [
          "checkout",
          "landing page",
          "mobile flow",
          "design system",
          "pricing page",
          "dashboard",
        ];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wordsKey, isChic]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(media.matches);

    const updateMotion = () => setReducedMotion(media.matches);
    media.addEventListener("change", updateMotion);

    return () => media.removeEventListener("change", updateMotion);
  }, []);

  useEffect(() => {
    const crowd = crowdRef.current;
    if (!crowd) return;

    const output = document.getElementById("afrobella-hero-thing");
    if (!output) return;

    let ti = 0;
    let ci = things[0].length;
    let deleting = false;

    output.textContent = things[0];

    let typingInterval: NodeJS.Timeout | undefined;

    if (!reducedMotion) {
      typingInterval = setInterval(() => {
        const word = things[ti];

        if (!deleting) {
          ci++;
          if (ci > word.length) {
            deleting = true;
            ci = word.length + 8;
          }
        } else {
          ci--;
          if (ci < 0) {
            deleting = false;
            ti = (ti + 1) % things.length;
            ci = 0;
          }
        }

        output.textContent = word.slice(0, Math.max(0, Math.min(ci, word.length)));
      }, 75);
    }

    interface Person {
      wrapper: HTMLDivElement;
      element: HTMLDivElement;
      image: HTMLImageElement;
      t: number;
      dir: number;
      speed: number;
      x: number;
      depth: number;
      phase: number;
    }

    const people: Person[] = [];
    let mx = 0;
    let tx = 0;
    let last = performance.now();
    let frame = 0;

    const place = (person: Person, anywhere = false) => {
      person.t = 32 + Math.random() * 52;
      const width = 120 + (person.t - 32) * 2.3;

      person.dir = Math.random() < 0.5 ? 1 : -1;
      // Serene, slow editorial runway pace (~0.7 to 2.0 vw/s)
      person.speed = 28 / (14 + Math.random() * 26);
      person.x = anywhere ? -4 + Math.random() * 108 : person.dir > 0 ? -5 : 104;
      person.depth = (person.t - 32) / 52;
      person.phase = Math.random() * Math.PI * 2;

      person.wrapper.style.cssText = `
        top:${person.t.toFixed(2)}%;
        width:${width.toFixed(1)}px;
        height:${(width * 1.35).toFixed(1)}px;
        z-index:${Math.floor(person.t)};
      `;

      person.image.src = AFRO_PEEPS[Math.floor(Math.random() * AFRO_PEEPS.length)];
      // Keep foreground designs crisp; soften only distant background figures
      person.image.style.filter = `blur(${Math.max(0, (70 - person.t) * 0.032).toFixed(2)}px)`;
      person.image.style.opacity = (0.45 + person.depth * 0.48).toFixed(2);
      person.image.style.transform = `scaleX(${person.dir})`;
    };

    const count = window.innerWidth < 640 ? 20 : 28;

    for (let i = 0; i < count; i++) {
      const wrapper = document.createElement("div");
      wrapper.className = "absolute left-0 will-change-transform";

      const element = document.createElement("div");
      element.className = "h-full w-full will-change-transform [backface-visibility:hidden]";

      const img = document.createElement("img");
      img.alt = "";
      img.draggable = false;
      img.decoding = "async";
      img.className = "block h-full w-full";

      element.appendChild(img);
      wrapper.appendChild(element);
      crowd.appendChild(wrapper);

      const person: Person = {
        wrapper,
        element,
        image: img,
        t: 0,
        dir: 1,
        speed: 1,
        x: 0,
        depth: 0,
        phase: 0,
      };
      place(person, true);
      people.push(person);
    }

    const handlePointerMove = (event: MouseEvent) => {
      tx = event.clientX / window.innerWidth - 0.5;
    };

    window.addEventListener("pointermove", handlePointerMove);

    const animate = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      mx += (tx - mx) * 0.05;

      people.forEach((person) => {
        if (!reducedMotion) {
          person.x += person.dir * person.speed * dt;
          if (person.x > 105 || person.x < -6) {
            place(person);
          }
        }

        // Gentle walking cadence bob
        const bob = reducedMotion ? 0 : Math.sin(now * 0.0022 + person.phase) * 2.5;
        person.element.style.transform = `translate3d(calc(-50% + ${person.x.toFixed(2)}vw), calc(-50% + ${bob.toFixed(1)}px), 0)`;
        person.wrapper.style.transform = `translate3d(${(-mx * person.depth * 2.5).toFixed(2)}vw, 0, 0)`;
      });

      if (!reducedMotion) {
        frame = requestAnimationFrame(animate);
      }
    };

    if (!reducedMotion) {
      frame = requestAnimationFrame(animate);
    }

    return () => {
      if (typingInterval) clearInterval(typingInterval);
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", handlePointerMove);
      crowd.innerHTML = "";
    };
  }, [reducedMotion, things, isChic]);

  return (
    <section
      className={cn(
        "relative isolate min-h-[82vh] lg:min-h-[88vh] w-full overflow-hidden font-sans antialiased flex flex-col justify-center border-b",
        isChic
          ? "bg-gradient-to-b from-[#FAF5EF] via-[#FDF6F0] to-[#FAF5EF] text-[#381D23] border-[#E8D5CE]"
          : "bg-[#000] text-[#ededef] border-white/10",
        className
      )}
    >
      {/* Background glow orb */}
      <div
        className={cn(
          "pointer-events-none absolute left-1/2 top-[-240px] -ml-[450px] h-[720px] w-[900px] animate-orb-spin rounded-full blur-[140px]",
          isChic
            ? "bg-[conic-gradient(from_0deg,#E8D5CE,#FBCFE8,#D94F70,#F59E0B,#E8D5CE)] opacity-[0.35]"
            : "bg-[conic-gradient(from_0deg,#78b8f9,#5667ff,#4d2ff9,#78b8f9)] opacity-[0.28]"
        )}
      />

      {/* Soft bottom fade so walking Afro silhouettes blend smoothly into the next section */}
      {isChic && (
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#FAF5EF] via-[#FAF5EF]/60 to-transparent z-[4]" />
      )}

      {/* Main Hero Content */}
      <div className="relative z-[5] px-4 sm:px-6 pt-12 pb-32 sm:pt-16 sm:pb-40 text-center max-w-5xl mx-auto">
        {/* Eyebrow badge */}
        <div
          className={cn(
            "inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-xs font-medium backdrop-blur-md border animate-rise shadow-2xs",
            isChic
              ? "bg-white/95 text-[#381D23] border-[#E8D5CE]"
              : "bg-white/10 text-stone-200 border-white/20"
          )}
        >
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span
            className={cn(
              "font-mono text-[11px] uppercase tracking-wider font-bold",
              isChic ? "text-[#A3324E]" : "text-white"
            )}
          >
            {eyebrow || "Santiago de Cali · Taller de Isabella C."}
          </span>
          {isChic && (
            <>
              <span className="hidden sm:inline text-[#D4BDB5]">|</span>
              <span className="hidden sm:inline text-[#6B545A] text-[11px]">
                Satín Seda & Cosmética Consciente
              </span>
            </>
          )}
        </div>

        {/* Heading */}
        <h1
          className={cn(
            "font-display animate-rise text-[clamp(36px,5.8vw,72px)] font-bold leading-[1.06] tracking-[-1.5px] sm:tracking-[-2.5px]",
            isChic ? "text-[#381D23]" : "text-white"
          )}
        >
          {headline ? (
            headline
          ) : (
            <>
              Amor propio, nutrición &amp;
              <br />
              <span className="relative inline-block mt-1">
                <span
                  className={cn(
                    isChic &&
                      "text-transparent bg-clip-text bg-gradient-to-r from-[#B84E68] via-[#A3324E] to-[#88243D]"
                  )}
                >
                  {headlineAccent || "libertad para tu corona."}
                </span>
                <svg
                  viewBox="0 0 520 22"
                  preserveAspectRatio="none"
                  className="absolute -bottom-[12px] left-[-1%] h-[20px] w-[102%] overflow-visible"
                >
                  <defs>
                    <linearGradient id="rose-underline-gradient" x1="0" x2="1">
                      <stop stopColor={isChic ? "#B84E68" : "#78B8F9"} />
                      <stop offset=".55" stopColor={isChic ? "#A3324E" : "#5667FF"} />
                      <stop offset="1" stopColor={isChic ? "#D97706" : "#4D2FF9"} />
                    </linearGradient>
                  </defs>
                  <path
                    pathLength="1"
                    d="M6 14C120 4 300 3 514 12"
                    className="animate-underline-draw fill-none stroke-[5] [stroke:url(#rose-underline-gradient)] [stroke-linecap:round] [stroke-dasharray:1] [stroke-dashoffset:1]"
                  />
                </svg>
              </span>
            </>
          )}
        </h1>

        {/* Description */}
        <p
          className={cn(
            "mx-auto mt-6 max-w-[680px] animate-rise text-sm sm:text-base md:text-lg leading-relaxed",
            isChic ? "text-[#5E484E]" : "text-gray-400"
          )}
        >
          {description ||
            "Gorros de satín seda hechos a mano en Cali, tratamientos liberados Ponto y asesoría directa con Isabella para que tus rizos brillen sin frizz."}
        </p>

        {/* CTA buttons */}
        <div className="mt-8 flex animate-rise flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <a
            href={primaryCta?.href || "#"}
            onClick={primaryCta?.onClick}
            target={primaryCta?.href?.startsWith("http") ? "_blank" : undefined}
            rel={primaryCta?.href?.startsWith("http") ? "noopener noreferrer" : undefined}
            className={cn(
              "group relative inline-flex min-h-[50px] sm:min-h-[54px] items-center justify-center gap-2.5 overflow-hidden rounded-full px-8 text-sm sm:text-base font-semibold tracking-wide shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-95",
              isChic
                ? "bg-[#A3324E] hover:bg-[#88243D] text-white shadow-[#A3324E]/25"
                : "bg-gradient-to-b from-[#6b7ef9] to-[#4c60ef] text-white shadow-[inset_0_1px_0_rgba(255,255,255,.35),0_0_0_1px_rgba(91,112,247,.6),0_16px_40px_-12px_rgba(91,112,247,.85)]"
            )}
          >
            <span className="absolute inset-y-0 -left-[60%] w-[40%] skew-x-[-20deg] animate-button-sweep bg-gradient-to-r from-transparent via-white/40 to-transparent" />
            <span className="relative">{primaryCta?.label || "Asesoría Capilar en WhatsApp"}</span>
            <span className="relative transition-transform group-hover:translate-x-[3px]">
              <ArrowIcon />
            </span>
          </a>

          {secondaryCta && (
            <a
              href={secondaryCta.href || "#"}
              onClick={secondaryCta.onClick}
              className={cn(
                "inline-flex min-h-[50px] sm:min-h-[54px] items-center justify-center gap-2.5 rounded-full px-7 text-sm sm:text-base font-medium transition border backdrop-blur-sm",
                isChic
                  ? "border-[#E8D5CE] bg-white/90 text-[#381D23] hover:bg-[#FAF5EF] hover:border-[#D4BDB5] shadow-2xs"
                  : "border-white/[0.14] bg-white/[0.04] text-white hover:bg-white/[0.08]"
              )}
            >
              {secondaryCta.label}
            </a>
          )}
        </div>

        {/* Composer / Interactive Box */}
        <div className="relative mx-auto mt-10 w-full max-w-[620px] animate-rise">
          <div
            className={cn(
              "absolute -inset-x-12 -inset-y-8 -z-10 rounded-3xl blur-2xl",
              isChic
                ? "bg-[radial-gradient(closest-side,rgba(232,213,206,0.55),transparent)]"
                : "bg-[radial-gradient(closest-side,rgba(0,0,0,.85),transparent)]"
            )}
          />

          {(() => {
            const headingText =
              composer?.heading !== undefined
                ? composer.heading
                : "Encuentra la rutina ideal para tu melena";
            return headingText ? (
              <h2
                className={cn(
                  "text-xl sm:text-2xl font-bold leading-tight font-display",
                  isChic ? "text-[#381D23]" : "text-white font-[Caveat,cursive]"
                )}
              >
                {headingText}
              </h2>
            ) : null;
          })()}

          {(() => {
            const subheadingText =
              composer?.subheading !== undefined
                ? composer.subheading
                : "Evaluamos porosidad alta, media o baja y tipo de rizo (3A a 4C) con Isabella.";
            return subheadingText ? (
              <p
                className={cn(
                  "mb-4 mt-1.5 text-xs sm:text-sm",
                  isChic ? "text-[#6B545A]" : "text-gray-400"
                )}
              >
                {subheadingText}
              </p>
            ) : null;
          })()}

          <div
            className={cn(
              "relative rounded-2xl p-2.5 pl-4 sm:p-3 sm:pl-5 text-left shadow-lg border transition-all backdrop-blur-md",
              isChic
                ? "bg-white/95 border-[#E8D5CE] shadow-[0_20px_45px_-15px_rgba(163,50,78,0.18)]"
                : "bg-[#121215] border-white/10 shadow-[0_30px_60px_-20px_rgba(0,0,0,.95)]"
            )}
          >
            <div className="flex items-center justify-between gap-3">
              <div
                className={cn(
                  "min-w-0 flex-1 text-sm sm:text-base",
                  isChic ? "text-[#5E484E]" : "text-[#8e8e98]"
                )}
              >
                <span>{composer?.prefix || "Quiero transformar "}</span>
                <b
                  id="afrobella-hero-thing"
                  className={cn(
                    "font-bold",
                    isChic ? "text-[#A3324E]" : "text-white font-medium"
                  )}
                >
                  {things[0]}
                </b>
                <i
                  className={cn(
                    "ml-1 inline-block h-[18px] w-0.5 animate-caret-blink align-[-2px]",
                    isChic ? "bg-[#A3324E]" : "bg-[#5b70f7]"
                  )}
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  const currentWord =
                    document.getElementById("afrobella-hero-thing")?.textContent || "";
                  if (composer?.onAction) {
                    composer.onAction(currentWord);
                  }
                }}
                className={cn(
                  "inline-flex h-[40px] sm:h-[42px] shrink-0 items-center gap-1.5 rounded-xl px-4 sm:px-5 text-xs sm:text-sm font-bold transition shadow-xs cursor-pointer",
                  isChic
                    ? "bg-[#A3324E] hover:bg-[#88243D] text-white"
                    : "bg-white text-black hover:bg-gray-200"
                )}
              >
                <span>{composer?.buttonText || "Diagnosticar"}</span>
                <ArrowIcon />
              </button>
            </div>
          </div>
        </div>

        {bottomContent && <div className="mt-8 animate-rise">{bottomContent}</div>}
      </div>

      {/* Animated Walking Afro & Curly Hair Characters */}
      <div
        ref={crowdRef}
        className="pointer-events-none absolute bottom-0 left-0 right-0 z-[3] h-[34vh] overflow-hidden"
        aria-hidden="true"
      />
    </section>
  );
};

export default Component;
