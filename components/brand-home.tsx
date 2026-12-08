'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Heart,
  ShieldCheck,
  CheckCircle2,
  MessageCircle,
  ArrowRight,
  Sun,
  Moon,
  Smile,
  Crown,
  Droplets,
  Layers,
  ShoppingBag,
  Clock,
  MapPin,
  Share2,
  Check,
  Sparkle,
  SparkleIcon,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Component as ModernHeroSection } from '@/components/ui/modren-and-stunning-hero-section';
import { cn, formatCOP } from '@/lib/utils';
import {
  TenantShell,
  whatsappLinkFor,
  type TenantMeta,
} from './tenant-layout';
import { type ProductItem } from './client-interactions';

interface AfroBellaBespokeHomeProps {
  meta: TenantMeta;
  products?: ProductItem[];
}

const POROSITY_GUIDES = [
  {
    id: 'alta',
    title: 'Porosidad Alta',
    badge: 'Cutícula Abierta',
    vibe: 'Tu cabello absorbe el agua al instante pero se seca en minutos y tiende al frizz áspero.',
    solution: 'Método LOC (Líquido + Óleo + Crema densa). Necesitas mantecas ricas y sellado con aceite de ricino.',
    heroProduct: 'Tratamiento Ponto Full HD 1000g + Gorro de Satín Doble Faz',
    priceEstimate: '$59.500 COP',
  },
  {
    id: 'media',
    title: 'Porosidad Media',
    badge: 'Equilibrio Óptimo',
    vibe: 'Los rizos retienen la humedad adecuadamente y responden con brillo elástico a la nutrición.',
    solution: 'Técnica de Fitagem con cepillo pulpo de 8 hileras flexibles para armar cintas perfectas.',
    heroProduct: 'Kit Completo de Definición (Ponto + Cepillo Pulpo + Atomizador)',
    priceEstimate: '$65.000 COP',
  },
  {
    id: 'baja',
    title: 'Porosidad Baja',
    badge: 'Cutícula Sellada',
    vibe: 'El agua resbala al principio y los productos densos pueden acumularse y dejar sensación pesada.',
    solution: 'Hidratación con calor tibio (toalla húmeda) y bruma refrescante con atomizador continuo 300ml.',
    heroProduct: 'Atomizador Continuo 300ml + Gorro Térmico & Bruma Ligera',
    priceEstimate: '$45.000 COP',
  },
];

const CURL_PATTERNS = [
  {
    type: 'Tipo 2 (2A - 2C)',
    name: 'Ondas Playeras & Suaves',
    desc: 'Ondas en forma de S suelta que necesitan ligereza y volumen en la raíz sin apelmazar.',
    tag: 'Ondas Naturales',
  },
  {
    type: 'Tipo 3 (3A - 3C)',
    name: 'Rizos Definidos & Espirales',
    desc: 'Resortes elásticos que florecen con la crema Ponto y la técnica de pulsing de puntas a raíz.',
    tag: 'Rizos Elásticos',
  },
  {
    type: 'Tipo 4 (4A - 4C)',
    name: 'Afro Poderoso & Zig-Zag',
    desc: 'La textura más densa y vulnerable a la sequedad. Requiere nutrición profunda y satín todas las noches.',
    tag: 'Corona Afro',
  },
];

const EDITORIAL_GALLERY = [
  {
    id: 'curls-defined',
    image: '/media/vendors/afrobella/pexels-curls-defined.webp',
    pattern: 'Rizos Tipo 3B / 3C',
    title: 'Definición en Cintas & Elasticidad Viva',
    technique: 'Fitagem con Cepillo Pulpo + Crema Ponto Full HD',
    caption: 'Rizos hidratados que rebotan con naturalidad. Cero rigidez y cutícula sellada con brillo espejo durante 5 días.',
    waPrompt: '¡Hola Isabella! Vi el resultado de Rizos 3B/3C con rebote elástico en tu vitrina y quiero esa rutina para mi cabello.',
  },
  {
    id: 'afro-glow',
    image: '/media/vendors/afrobella/pexels-afro-glow.webp',
    pattern: 'Rizos Tipo 3C / 4A',
    title: 'Luminosidad & Retención de Humedad',
    technique: 'Método LOC con Aceite de Ricino',
    caption: 'Brillo y nutrición real en Cali. La cutícula retiene el agua gracias a la combinación de satín de seda y mantecas orgánicas.',
    waPrompt: '¡Hola Isabella! Me encantó la luminosidad de rizos 3C/4A en tu galería, ¿qué productos me recomiendas?',
  },
  {
    id: 'crown-volume',
    image: '/media/vendors/afrobella/pexels-crown-volume.webp',
    pattern: 'Afro Tipo 4B / 4C',
    title: 'Volumen Soberano & Textura Protegida',
    technique: 'Nutrición con D-Pantenol & Sin Sulfatos',
    caption: 'Corona con identidad propia. La hebra no se quiebra ni sufre encogimiento agresivo cuando se cuida con satín reversible.',
    waPrompt: '¡Hola Isabella! Tengo cabello Afro 4B/4C y quiero asesoría para lucir mi corona con volumen y sin quiebre.',
  },
  {
    id: 'satin-sleep',
    image: '/media/vendors/afrobella/pexels-satin-sleep.webp',
    pattern: 'Cuidado Nocturno',
    title: 'El Cuarto Día Después: Cero Frizz',
    technique: 'Gorro de Satín Seda Doble Faz Reversible',
    caption: 'Despertar sin frizz ni enredos. La fibra de satín no absorbe tus aceites naturales a diferencia del algodón tradicional.',
    waPrompt: '¡Hola Isabella! Quisiera pedir el gorro de satín seda reversible ($20.000 COP) para proteger mis rizos al dormir.',
  },
];

export function AfroBellaBespokeHome({ meta, products = [] }: AfroBellaBespokeHomeProps) {
  const [selectedPorosity, setSelectedPorosity] = useState(POROSITY_GUIDES[0]);
  const [selectedPattern, setSelectedPattern] = useState(CURL_PATTERNS[1]);
  const [satinSide, setSatinSide] = useState<'rosado' | 'beige'>('rosado');
  const [activeFitagemStep, setActiveFitagemStep] = useState<number>(0);
  const [copiedLink, setCopiedLink] = useState(false);
  const basePath = meta.customDomain ? '' : `/${meta.subdomain}`;

  const ctaWaUrl = whatsappLinkFor(meta, {
    customMessage: `¡Hola Isabella! Te escribo desde AfroBella en El Gato Colectivo. Quisiera una asesoría capilar personalizada para mi cabello (${selectedPattern.name}, ${selectedPorosity.title}).`,
  });

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  return (
    <TenantShell meta={meta} currentPath={basePath || '/'}>
      {/* =========================================================================
          1. MODERN ANIMATED AFROBELLA HERO (LOCALIZED & ROSE-CHIC IDENTITY)
          ========================================================================= */}
      <ModernHeroSection
        theme="rose-chic"
        eyebrow="Santiago de Cali · Taller de Isabella C."
        headline={
          <>
            Amor propio, nutrición &amp;
            <br />
            <span className="relative inline-block mt-1">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B84E68] via-[#A3324E] to-[#88243D]">
                libertad para tu corona.
              </span>
              <svg
                viewBox="0 0 520 22"
                preserveAspectRatio="none"
                className="absolute -bottom-[12px] left-[-1%] h-[20px] w-[102%] overflow-visible"
              >
                <defs>
                  <linearGradient id="rose-underline-gradient" x1="0" x2="1">
                    <stop stopColor="#B84E68" />
                    <stop offset=".55" stopColor="#A3324E" />
                    <stop offset="1" stopColor="#D97706" />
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
        }
        description="Gorros de satín seda hechos a mano en Cali, tratamientos liberados Ponto y asesoría directa con Isabella para que tus rizos brillen sin frizz."
        rotatingWords={[
          'tu corona rizada',
          'tu definición sin frizz',
          'tu gorro de satín',
          'tu ritual de nutrición',
          'tus rizos 3A a 4C',
          'tu melena afro libre',
        ]}
        primaryCta={{
          label: 'Asesoría Capilar en WhatsApp',
          href: ctaWaUrl || '#diagnostico',
        }}
        secondaryCta={{
          label: 'Ver Colección & Gorros ($20.000 COP)',
          href: '#catalogo',
        }}
        composer={{
          heading: '',
          subheading: '',
          prefix: 'Quiero transformar ',
          buttonText: 'Diagnosticar',
          onAction: () => {
            document.getElementById('diagnostico')?.scrollIntoView({ behavior: 'smooth' });
          },
        }}
      />

      {/* Micro-interaction Bar: Localized Cali Delivery + Share Vitrina */}
      <div className="bg-[#F5EDE4]/95 border-b border-[#E8D5CE] py-3 px-4 sm:px-6">
        <div className="container max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs text-[#381D23] font-medium">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>
              <strong>Taller en Santiago de Cali:</strong> Confección artesanal &amp; envíos el mismo día a todo el Valle del Cauca.
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-white hover:bg-[#FAF5EF] text-[#381D23] border border-[#E8D5CE] shadow-2xs transition-all hover:scale-105 active:scale-95 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#A3324E]/30"
              title="Compartir vitrina de AfroBella"
            >
              {copiedLink ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span className="text-emerald-700 font-bold">¡Enlace copiado!</span>
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5 text-[#A3324E]" />
                  <span>Compartir vitrina</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* =========================================================================
          2. THE SATIN SILK MANIFESTO (SATÍN REVERSIBLE VS. ALGODÓN)
          ========================================================================= */}
      <section className="py-16 sm:py-24 bg-[#FDF9F5] border-b border-[#E8D5CE]">
        <div className="container max-w-5xl px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            {/* Visual Frame with Inset Real Pexels Sleeping Result */}
            <div className="lg:col-span-5 relative min-w-0">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-2 border-[#E8D5CE] relative group bg-[#FAF5EF]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/media/vendors/afrobella/gorro-satin-antifrizz.webp"
                  alt="Gorro de satín seda reversible rosado y beige confeccionado en Cali"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/75 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-rose-200 font-semibold block mb-1">
                    Confección Artesanal Caleña
                  </span>
                  <p className="font-display font-bold text-lg leading-snug">
                    Doble capa reversible en satín seda: suavidad que no marca tu frente.
                  </p>
                </div>
              </div>

              {/* Floating Real Result Card featuring pexels-satin-sleep.webp */}
              <div className="absolute -bottom-6 -right-3 sm:-right-6 bg-white/95 backdrop-blur-md rounded-2xl p-3 shadow-xl border border-[#E8D5CE] flex items-center gap-3 max-w-[240px] group transition-all hover:scale-105">
                <div className="h-14 w-14 rounded-xl overflow-hidden shrink-0 border border-[#E8D5CE]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/media/vendors/afrobella/pexels-satin-sleep.webp"
                    alt="Resultado al despertar con gorro de satín"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
                <div>
                  <span className="text-xs font-bold text-[#381D23] block font-display">
                    ✨ Cero Frizz al Despertar
                  </span>
                  <p className="text-[10px] text-[#6B545A] mt-0.5 leading-tight">
                    Rizo definido y hebra intacta hasta el 4to día.
                  </p>
                </div>
              </div>
            </div>

            {/* Editorial Content */}
            <div className="lg:col-span-7 space-y-6 min-w-0">
              <div>
                <span className="text-xs font-mono tracking-widest uppercase text-[#A3324E] font-semibold block mb-2">
                  El Secreto de la Noche
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#381D23] leading-tight">
                  ¿Por qué cambiar la funda de algodón por satín de seda?
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#5E484E] leading-relaxed">
                  El algodón es una fibra porosa que absorbe hasta el 60% de los aceites y cremas que aplicas en tu cabello, generando fricción áspera que rompe los rizos mientras duermes.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-2xl p-5 bg-white border border-[#E8D5CE] shadow-xs hover:border-[#D4BDB5] transition-colors">
                  <div className="flex items-center gap-2.5 mb-2 font-display font-bold text-[#381D23] text-base">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                    <span>Satín de Seda Doble Faz</span>
                  </div>
                  <ul className="text-xs text-[#5E484E] space-y-1.5 leading-relaxed">
                    <li>• Cero fricción: las hebras se deslizan suavemente.</li>
                    <li>• Sella la hidratación interna de la cutícula.</li>
                    <li>• Mantiene el rizo armado por 4 a 5 días ("Día después").</li>
                    <li>• Banda plana de 3 cm que no deja marcas en la frente.</li>
                  </ul>
                </div>

                <div className="rounded-2xl p-5 bg-[#FAF5EF] border border-[#E8D5CE]/70">
                  <div className="flex items-center gap-2.5 mb-2 font-display font-bold text-[#381D23] text-base">
                    <span className="text-[#A3324E] font-bold">✕</span>
                    <span>Algodón Tradicional</span>
                  </div>
                  <ul className="text-xs text-[#6B545A] space-y-1.5 leading-relaxed">
                    <li>• Chupa los aceites y reseca las puntas.</li>
                    <li>• Enredos matutinos y quiebre de hebras débiles.</li>
                    <li>• Frizz incontrolable al despertar.</li>
                    <li>• Te obliga a lavar y definir a diario.</li>
                  </ul>
                </div>
              </div>

              {/* Interactive Satin Reversible Swatch Switcher */}
              <div className="rounded-2xl bg-white border border-[#E8D5CE] p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span
                    className={cn(
                      "h-6 w-6 rounded-full border-2 shadow-xs transition-colors duration-300 shrink-0",
                      satinSide === 'rosado'
                        ? "bg-[#E89EB0] border-[#A3324E]"
                        : "bg-[#E9D8C4] border-[#8C6E58]"
                    )}
                  />
                  <div className="text-left">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#A3324E] font-bold block">
                      Vista doble faz
                    </span>
                    <span className="text-xs font-semibold text-[#381D23]">
                      {satinSide === 'rosado' ? 'Cara Rosado Pétalo (satín seda)' : 'Cara Beige Satinado (satín seda)'}
                    </span>
                  </div>
                </div>

                <div className="inline-flex rounded-full bg-[#FAF5EF] p-1 border border-[#E8D5CE]">
                  <button
                    type="button"
                    onClick={() => setSatinSide('rosado')}
                    className={cn(
                      "px-3 py-1.5 rounded-full text-xs font-semibold transition-all afro-press cursor-pointer",
                      satinSide === 'rosado'
                        ? "bg-[#A3324E] text-white shadow-2xs"
                        : "text-[#5E484E] hover:text-[#381D23]"
                    )}
                  >
                    Rosado
                  </button>
                  <button
                    type="button"
                    onClick={() => setSatinSide('beige')}
                    className={cn(
                      "px-3 py-1.5 rounded-full text-xs font-semibold transition-all afro-press cursor-pointer",
                      satinSide === 'beige'
                        ? "bg-[#381D23] text-white shadow-2xs"
                        : "text-[#5E484E] hover:text-[#381D23]"
                    )}
                  >
                    Beige
                  </button>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Button
                  asChild
                  className="bg-[#A3324E] hover:bg-[#88243D] text-white rounded-full min-h-[48px] h-auto py-3 px-6 sm:px-7 text-sm font-semibold tracking-wide gap-2.5 whitespace-normal text-center max-w-full shadow-sm shadow-[#A3324E]/20 transition-all hover:scale-[1.02] afro-press"
                >
                  <a
                    href={
                      whatsappLinkFor(meta, {
                        customMessage: `¡Hola Isabella! Quisiera encargar el gorro de satín doble capa reversible rosado/beige ($20.000 COP) — me encantó la cara ${satinSide === 'rosado' ? 'Rosado Pétalo' : 'Beige Satinado'}.`,
                      }) || '#'
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ShoppingBag className="h-4 w-4 shrink-0" />
                    <span>Pedir gorro de satín reversible ($20.000 COP)</span>
                  </a>
                </Button>
                <a
                  href="#galeria"
                  className="inline-flex items-center min-h-[44px] text-xs font-semibold text-[#A3324E] hover:text-[#88243D] underline underline-offset-4 px-4 py-2 transition-colors"
                >
                  Ver fotos de resultados reales →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. EDITORIAL GALLERY: CORONAS CALEÑAS (HIGH-RESOLUTION PEXELS PHOTOGRAPHY)
          ========================================================================= */}
      <section id="galeria" className="py-16 sm:py-24 bg-[#FAF5EF] border-b border-[#E8D5CE]">
        <div className="container max-w-6xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-mono tracking-widest uppercase text-[#A3324E] font-semibold block mb-2">
              Galería Editorial Caleña
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#381D23]">
              El Esplendor de tu Corona: Definición & Libertad
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-[#5E484E] leading-relaxed">
              Fotografía real de texturas y resultados con nuestra rutina liberada de sulfatos, satín artesanal y técnica de fitagem.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {EDITORIAL_GALLERY.map((item) => {
              const itemWaUrl = whatsappLinkFor(meta, {
                customMessage: item.waPrompt,
              });

              return (
                <div
                  key={item.id}
                  className="group relative rounded-3xl overflow-hidden bg-white border border-[#E8D5CE] shadow-2xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
                >
                  {/* Photo Frame */}
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#FAF5EF]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent" />

                    {/* Pattern badge */}
                    <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md text-[#381D23] text-[10px] font-mono font-bold px-2.5 py-1 rounded-full shadow-xs border border-[#E8D5CE]/50">
                      {item.pattern}
                    </div>

                    {/* Floating caption on hover / mobile */}
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <span className="text-[10px] font-mono text-rose-200 font-semibold block mb-0.5">
                        {item.technique}
                      </span>
                      <h3 className="font-display font-bold text-sm leading-snug">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  {/* Caption & Micro CTA */}
                  <div className="p-4 flex flex-col justify-between flex-1 bg-white">
                    <p className="text-xs text-[#5E484E] leading-relaxed mb-4">
                      {item.caption}
                    </p>

                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="w-full border-[#E8D5CE] text-[#381D23] hover:bg-[#FAF5EF] hover:border-[#D4BDB5] rounded-xl text-xs font-semibold tracking-wide min-h-[42px] gap-2 transition-colors"
                    >
                      <a href={itemWaUrl || '#'} target="_blank" rel="noopener noreferrer">
                        <MessageCircle className="h-4 w-4 text-emerald-600" />
                        <span>Quiero este resultado</span>
                      </a>
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. INTERACTIVE POROSITY & CURL PATTERN STUDIO
          ========================================================================= */}
      <section id="diagnostico" className="py-16 sm:py-24 bg-[#FDF9F5] border-b border-[#E8D5CE]">
        <div className="container max-w-5xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-mono tracking-widest uppercase text-[#A3324E] font-semibold block mb-2">
              Diagnóstico Capilar
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#381D23]">
              Tu Fórmula según tu Porosidad
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-[#5E484E] leading-relaxed">
              No todos los rizos necesitan los mismos productos. Selecciona tu nivel de porosidad para descubrir tu cronograma ideal:
            </p>
          </div>

          {/* Porosity Selector */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {POROSITY_GUIDES.map((porosity) => {
              const isSelected = selectedPorosity.id === porosity.id;
              return (
                <div
                  key={porosity.id}
                  onClick={() => setSelectedPorosity(porosity)}
                  className={cn(
                    'cursor-pointer rounded-3xl p-6 sm:p-7 border transition-all duration-300 flex flex-col justify-between hover:-translate-y-1',
                    isSelected
                      ? 'border-[#A3324E] bg-white shadow-md ring-2 ring-[#A3324E]/20 scale-[1.02]'
                      : 'border-[#E8D5CE] bg-white/70 hover:border-[#CFAFA5] hover:bg-white'
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#A3324E]">
                        {porosity.badge}
                      </span>
                      {isSelected ? (
                        <span className="flex items-center gap-1 text-[11px] font-bold text-[#A3324E] bg-[#F5ECE8] px-2.5 py-0.5 rounded-full">
                          <Check className="h-3 w-3" />
                          <span>Activo</span>
                        </span>
                      ) : (
                        <Sparkles className="h-4 w-4 text-stone-300" />
                      )}
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#381D23] mb-2">
                      {porosity.title}
                    </h3>
                    <p className="text-xs text-[#5E484E] leading-relaxed mb-4">
                      {porosity.vibe}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E8D5CE]">
                    <p className="text-xs text-[#381D23] font-medium mb-2">
                      💡 {porosity.solution}
                    </p>
                    <div className="flex items-center justify-between text-[11px] font-semibold text-[#A3324E]">
                      <span>✨ {porosity.heroProduct}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Curl Pattern Picker */}
          <div className="rounded-3xl p-6 sm:p-10 bg-[#FAF5EF] border border-[#E8D5CE] shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-[#E8D5CE]">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#A3324E] block mb-1">
                  Paso 02 · Patrón de Onda
                </span>
                <h3 className="font-display text-2xl font-bold text-[#381D23]">
                  Selecciona la textura de tu melena
                </h3>
              </div>
              <span className="text-xs bg-[#F5EDE4] text-[#381D23] font-semibold px-3.5 py-1.5 rounded-full w-fit border border-[#E8D5CE]">
                Asesoría personalizada por Isabella en Cali
              </span>
            </div>

            <div className="grid sm:grid-cols-3 gap-4 mb-8">
              {CURL_PATTERNS.map((pattern) => {
                const isSelected = selectedPattern.type === pattern.type;
                return (
                  <button
                    key={pattern.type}
                    type="button"
                    onClick={() => setSelectedPattern(pattern)}
                    className={cn(
                      'p-4 rounded-2xl border text-left transition-all duration-200 hover:-translate-y-0.5',
                      isSelected
                        ? 'border-[#A3324E] bg-white shadow-md ring-2 ring-[#A3324E]/20'
                        : 'border-[#E8D5CE] bg-white/70 hover:border-[#CFAFA5] hover:bg-white'
                    )}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] font-mono text-[#A3324E] font-bold">
                        {pattern.type}
                      </span>
                      {isSelected && <span className="h-2 w-2 rounded-full bg-[#A3324E]" />}
                    </div>
                    <h4 className="font-display font-bold text-sm text-[#381D23] mb-1">
                      {pattern.name}
                    </h4>
                    <p className="text-xs text-[#5E484E] leading-relaxed">
                      {pattern.desc}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#E8D5CE]">
              <div className="text-xs text-[#6B545A]">
                Tu combinación seleccionada:{' '}
                <strong className="text-[#381D23] font-bold block sm:inline mt-0.5 sm:mt-0">
                  {selectedPattern.name} + {selectedPorosity.title} ({selectedPorosity.priceEstimate})
                </strong>
              </div>
              <Button
                asChild
                className="bg-[#A3324E] hover:bg-[#88243D] text-white rounded-full min-h-[48px] px-8 text-sm font-semibold tracking-wide gap-2.5 shadow-sm shadow-[#A3324E]/20 w-full sm:w-auto transition-transform active:scale-95"
              >
                <a href={ctaWaUrl || '#'} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4 text-emerald-300" />
                  <span>Consultar rutina completa con Isabella</span>
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. PRODUCT VITRINA (CREMA PONTO, KIT DEFINICIÓN, GORRO SATÍN)
          ========================================================================= */}
      <section id="catalogo" className="py-16 sm:py-24 bg-[#FAF5EF] border-b border-[#E8D5CE]">
        <div className="container max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-mono tracking-widest uppercase text-[#A3324E] font-semibold block mb-1">
                Línea Capilar Oficial
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#381D23]">
                Cuidado Consciente & Herramientas de Definición
              </h2>
              <p className="text-xs sm:text-sm text-[#5E484E] mt-1 max-w-xl">
                Productos 100% liberados de siliconas pesadas, petrolatos y sulfatos abrasivos. Envíos el mismo día en Cali.
              </p>
            </div>
            <Link
              href={`${basePath}/catalogo`}
              className="inline-flex items-center min-h-[44px] px-3.5 py-2 rounded-xl gap-1.5 text-xs font-semibold text-[#381D23] hover:text-[#A3324E] hover:bg-[#E8D5CE]/30 transition-colors"
            >
              <span>Ver catálogo completo</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((prod) => {
              const photo = prod.photos?.[0]?.url || meta.avatarUrl || '/media/vendors/afrobella/crema-ponto-fullhd.webp';
              const prodWaUrl = whatsappLinkFor(meta, {
                customMessage: `¡Hola Isabella! Me interesa comprar "${prod.title}" (${formatCOP(prod.priceCents)}) que vi en tu vitrina de AfroBella.`,
              });

              return (
                <div
                  key={prod.id}
                  className="rounded-3xl border border-[#E8D5CE] bg-white overflow-hidden shadow-2xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group"
                >
                  <div className="relative aspect-square overflow-hidden bg-[#FAF5EF]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photo}
                      alt={prod.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 bg-[#381D23]/90 backdrop-blur-md text-white text-[11px] font-mono px-3 py-1 rounded-full shadow-xs">
                      {prod.category || 'Cosmética Liberada'}
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-baseline justify-between gap-2 mb-2">
                        <h3 className="font-display font-bold text-base text-[#381D23] leading-tight">
                          {prod.title}
                        </h3>
                        <span className="font-mono font-bold text-sm text-[#A3324E] shrink-0">
                          {formatCOP(prod.priceCents)}
                        </span>
                      </div>
                      <p className="text-xs text-[#5E484E] line-clamp-3 leading-relaxed">
                        {prod.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#E8D5CE]/70 flex items-center justify-between gap-2">
                      <Button
                        asChild
                        size="sm"
                        className="w-full bg-[#381D23] hover:bg-[#A3324E] text-white rounded-xl text-xs font-semibold tracking-wider uppercase min-h-[46px] gap-2 shadow-xs transition-all duration-200 hover:scale-[1.01] active:scale-95"
                      >
                        <a href={prodWaUrl || '#'} target="_blank" rel="noopener noreferrer">
                          <MessageCircle className="h-4 w-4 text-emerald-400" />
                          <span>Pedir por WhatsApp</span>
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. TÉCNICAS DE PEINADO DE ISABELLA (FITAGEM & PLOPPING)
          ========================================================================= */}
      <section className="py-16 sm:py-24 bg-[#FDF9F5] border-b border-[#E8D5CE]">
        <div className="container max-w-5xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-mono tracking-widest uppercase text-[#A3324E] font-semibold block mb-2">
              Guía del Taller
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#381D23]">
              Técnicas de Estilizado que Transforman el Rizo
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-[#5E484E] leading-relaxed">
              El producto es solo la mitad del éxito: la técnica de aplicación define la memoria del rulo.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                step: '01. Fitagem en Cintas',
                title: 'Separación con Cepillo Pulpo',
                body: 'Divide el cabello húmedo en secciones delgadas. Pasa el cepillo pulpo desde la raíz girando ligeramente la muñeca para crear mechones individuales bien sellados.',
                caliTip: 'Tip Cali (clima cálido): aplica Ponto Full HD con el cabello bien mojado para que la brisa caleña no levante frizz al secar.',
              },
              {
                step: '02. Pulsing (Scrunch)',
                title: 'Activación del Resorte',
                body: 'Aprieta los mechones con las manos de abajo hacia arriba en dirección al cuero cabelludo. Escucha el sonido jugoso (squish): es la señal de hidratación retenida.',
                caliTip: 'Tip Cali (humedad del Valle): haz 3 a 4 pulsos suaves por sección y evita tocar los rizos mientras se forma el cast protector.',
              },
              {
                step: '03. Plopping & Satín',
                title: 'Secado sin Fricción',
                body: 'Envuelve el cabello en una toalla de microfibra por 20 minutos para retirar el exceso de agua sin frotar. Duerme siempre con tu gorro de satín para sellar el resultado.',
                caliTip: 'Tip Cali (noches frescas): usa la banda plana del gorro de satín justo en la línea frontal para amanecer con volumen sin marcas.',
              },
            ].map((item, idx) => {
              const isActive = activeFitagemStep === idx;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveFitagemStep(idx)}
                  className={cn(
                    "text-left rounded-3xl p-6 sm:p-7 border transition-all duration-300 cursor-pointer afro-card-hover afro-press",
                    isActive
                      ? "bg-white border-[#A3324E] ring-2 ring-[#A3324E]/15 shadow-md"
                      : "bg-white/90 border-[#E8D5CE] shadow-2xs"
                  )}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-xs text-[#A3324E] font-bold">
                      {item.step}
                    </span>
                    <span
                      className={cn(
                        "h-2 w-2 rounded-full transition-colors",
                        isActive ? "bg-[#A3324E]" : "bg-[#E8D5CE]"
                      )}
                    />
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#381D23] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#5E484E] leading-relaxed">
                    {item.body}
                  </p>
                  {isActive && (
                    <div className="mt-4 pt-3 border-t border-[#E8D5CE]/80 text-[11px] text-[#A3324E] font-medium leading-relaxed">
                      {item.caliTip}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          7. WHATSAPP CONCIERGE & LOCAL DELIVERIES
          ========================================================================= */}
      <section className="py-16 sm:py-24 bg-gradient-to-br from-[#2B151A] via-[#381D23] to-[#1E0D11] text-stone-100">
        <div className="container max-w-4xl px-4 sm:px-6 text-center">
          <div className="h-12 w-12 rounded-2xl bg-[#A3324E]/25 text-rose-200 flex items-center justify-center mx-auto mb-5 border border-[#A3324E]/30">
            <Crown className="h-6 w-6" />
          </div>

          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            ¿Dudas sobre cómo empezar tu transición capilar en Cali?
          </h2>

          <p className="mt-4 text-xs sm:text-sm text-rose-100/90 max-w-xl mx-auto leading-relaxed">
            Escríbele directamente a Isabella por WhatsApp. Envía una foto de tu cabello y recibe asesoría personalizada sobre qué productos y técnicas te darán rizos definidos y elásticos desde la primera semana.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button
              asChild
              className="bg-[#A3324E] hover:bg-[#88243D] text-white rounded-full min-h-[48px] h-auto py-3 px-6 sm:px-8 text-sm font-semibold tracking-wide gap-2.5 whitespace-normal text-center max-w-full shadow-lg shadow-[#A3324E]/30 transition-transform active:scale-95"
            >
              <a href={ctaWaUrl || '#'} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4 text-emerald-300" />
                <span>Iniciar asesoría personalizada en WhatsApp</span>
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-white/20 bg-white/10 hover:bg-white/20 text-white rounded-full min-h-[48px] px-7 text-sm font-medium transition-colors"
            >
              <Link href={`${basePath}/contacto`}>Envíos en Cali y Colombia</Link>
            </Button>
          </div>
        </div>
      </section>
    </TenantShell>
  );
}
