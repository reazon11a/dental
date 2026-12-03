import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type MutableRefObject,
  type ReactNode,
  type RefObject,
} from 'react';

/* ------------------------------------------------------------------ */
/* Images                                                              */
/* ------------------------------------------------------------------ */

const HERO_IMAGE =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260624_113640_ccf3cf97-d447-425b-a134-d7b09fc743fc.png&w=1280&q=85';

const SECTION2_IMAGE =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260624_114219_414dfe80-f15c-4e25-bf52-b13721f4bd88.png&w=1280&q=85';

const SECTION3_IMG1 =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260624_115253_c19ab167-8dd5-48b4-967d-b9f0d9d6e8fb.png&w=1280&q=85';

const SECTION3_IMG2 =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260624_115237_fc519057-6e87-4abf-999a-9610b8b085b4.png&w=1280&q=85';

const SECTION3_BG =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260624_114355_752ba9e6-0942-4abb-9047-5d9bb16632e9.png&w=1280&q=85';

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const featureBars = ['Advanced Dentistry', 'High Quality Equipment', 'Friendly Staff'];

const services: { name: string; num: string | null; active: boolean }[] = [
  { name: 'Dental\nVeneers', num: '01', active: true },
  { name: 'Dental\nCrowns', num: '02', active: false },
  { name: 'Teeth\nWhitening', num: '03', active: false },
  { name: 'Dental\nImplants', num: null, active: false },
];

const navLinks: { label: string; href: string }[] = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#' },
];

/* ------------------------------------------------------------------ */
/* Hooks                                                               */
/* ------------------------------------------------------------------ */

type MaskPosition = { x: number; y: number; sw: number; sh: number };

function useIsMobile(): boolean {
  const query = '(max-width: 767px)';
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches,
  );

  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  return isMobile;
}

/**
 * Measures each card's top-left offset inside the section (ignoring CSS
 * transforms, so the reveal animation can't skew the mask) plus the section size.
 * The section must be `relative` so it is the offsetParent of its cards.
 */
function useMaskPositions(
  sectionRef: RefObject<HTMLElement | null>,
  cardRefs: MutableRefObject<(HTMLElement | null)[]>,
  count: number,
): (MaskPosition | undefined)[] {
  const [positions, setPositions] = useState<(MaskPosition | undefined)[]>([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const measure = () => {
      const sw = section.offsetWidth;
      const sh = section.offsetHeight;
      const next = cardRefs.current.slice(0, count).map((card) => {
        if (!card) return undefined;
        let x = 0;
        let y = 0;
        let el: HTMLElement | null = card;
        while (el && el !== section) {
          x += el.offsetLeft;
          y += el.offsetTop;
          el = el.offsetParent as HTMLElement | null;
        }
        return { x, y, sw, sh };
      });
      setPositions((prev) => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(section);
    cardRefs.current.forEach((card) => card && observer.observe(card));
    return () => observer.disconnect();
  }, [sectionRef, cardRefs, count]);

  return positions;
}

/** Width the image would have if scaled to the section's height. */
function useImageWidth(src: string, sectionHeight: number): number {
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);

  useEffect(() => {
    const img = new Image();
    img.onload = () => setSize({ w: img.naturalWidth, h: img.naturalHeight });
    img.src = src;
    return () => {
      img.onload = null;
    };
  }, [src]);

  if (!size || !sectionHeight) return 0;
  return size.w * (sectionHeight / size.h);
}

function useStaggeredReveal(_count: number, threshold = 0.15, enabled = true) {
  // A callback ref, so a section can also keep its own ref (see the sections below).
  const [container, containerRef] = useState<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!container || !enabled || visible) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, [container, threshold, enabled, visible]);

  const getAnimStyle = (index: number): CSSProperties => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0)' : 'translateY(24px)',
    transition: `opacity 0.6s cubic-bezier(0.16,1,0.3,1) ${index * 120}ms, transform 0.6s cubic-bezier(0.16,1,0.3,1) ${index * 120}ms`,
  });

  return { containerRef, getAnimStyle };
}

/* ------------------------------------------------------------------ */
/* Masked card: one shared background, a different window per card     */
/* ------------------------------------------------------------------ */

type MaskedCardProps = {
  bgImage: string;
  position?: MaskPosition;
  imageWidth: number;
  focalX: number;
  className?: string;
  children?: ReactNode;
  cardRef?: (el: HTMLDivElement | null) => void;
  style?: CSSProperties;
};

function MaskedCard({
  bgImage,
  position,
  imageWidth,
  focalX,
  className = '',
  children,
  cardRef,
  style,
}: MaskedCardProps) {
  let maskStyle: CSSProperties = {};
  if (position) {
    const overflow = imageWidth > position.sw ? imageWidth - position.sw : 0;
    const focalOffset = overflow * focalX;
    maskStyle = {
      backgroundImage: `url(${bgImage})`,
      backgroundSize: `auto ${position.sh}px`,
      backgroundPosition: `-${position.x + focalOffset}px -${position.y}px`,
      backgroundRepeat: 'no-repeat',
    };
  }

  return (
    <div ref={cardRef} className={className} style={{ ...maskStyle, ...style }}>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Splash screen                                                       */
/* ------------------------------------------------------------------ */

function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setCount((c) => {
        if (c >= 100) {
          clearInterval(id);
          return 100;
        }
        return c + 1;
      });
    }, 20);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (count < 100) return;
    const exitTimer = setTimeout(() => setExiting(true), 200);
    const doneTimer = setTimeout(onComplete, 900);
    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [count, onComplete]);

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex items-end justify-start bg-white transition-opacity duration-700 ${
        exiting ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <span className="p-6 text-7xl font-bold leading-none tabular-nums text-black md:p-10 md:text-9xl">
        {count}
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Navbar                                                              */
/* ------------------------------------------------------------------ */

function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <nav className="fixed top-0 right-0 left-0 z-50 flex items-center justify-between bg-white/80 px-4 py-2 backdrop-blur-md md:px-6 md:py-3">
        <a href="#home" className="flex flex-col text-black">
          <span className="text-xl leading-none font-extrabold tracking-tight uppercase md:text-2xl">
            Dental
          </span>
          <span className="-mt-1.5 text-xl leading-none font-extrabold tracking-tight uppercase md:-mt-2 md:text-2xl">
            Health
          </span>
          <span className="mt-1.5 text-[8px] leading-none font-medium md:mt-2 md:text-[9px]">
            quality healthcare
          </span>
        </a>

        <div className="hidden items-center gap-6 md:flex">
          <button
            type="button"
            className="rounded-full border border-black bg-white px-6 py-3 text-sm font-semibold transition-colors duration-200 hover:bg-black hover:text-white"
          >
            Menu
          </button>
          <span className="text-sm font-semibold text-black">Dental Emergency</span>
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          className="relative flex h-10 w-10 items-center justify-center md:hidden"
        >
          <span
            className={`absolute h-0.5 w-6 rounded-full bg-black transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] ${
              open ? 'translate-y-0 rotate-45' : '-translate-y-2'
            }`}
          />
          <span
            className={`absolute h-0.5 w-6 rounded-full bg-black transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] ${
              open ? 'scale-x-0 opacity-0' : 'scale-x-100 opacity-100'
            }`}
          />
          <span
            className={`absolute h-0.5 w-6 rounded-full bg-black transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] ${
              open ? 'translate-y-0 -rotate-45' : 'translate-y-2'
            }`}
          />
        </button>
      </nav>

      <div
        className={`fixed inset-0 z-40 md:hidden ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}
        aria-hidden={!open}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/20 backdrop-blur-sm transition-opacity duration-500 ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <div
          className={`absolute top-0 right-0 h-full w-[85%] max-w-sm bg-white shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex h-full flex-col justify-center gap-1 px-8">
            {navLinks.map((link, i) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                tabIndex={open ? 0 : -1}
                style={{ transitionDelay: open ? `${100 + i * 60}ms` : '0ms' }}
                className={`text-4xl font-bold text-black transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] hover:text-neutral-500 ${
                  open ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'
                }`}
              >
                {link.label}
              </a>
            ))}

            <div
              style={{ transitionDelay: open ? '450ms' : '0ms' }}
              className={`mt-8 border-t border-neutral-200 pt-8 transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
                open ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'
              }`}
            >
              <p className="mb-4 text-sm font-semibold text-black">Dental Emergency</p>
              <button
                type="button"
                tabIndex={open ? 0 : -1}
                className="w-full rounded-full bg-black px-6 py-4 text-sm font-semibold text-white transition-colors duration-200 hover:bg-neutral-800"
              >
                Book Appointment
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Small shared piece                                                  */
/* ------------------------------------------------------------------ */

function ArrowIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      className={`rotate-[-45deg] ${className}`}
      aria-hidden="true"
    >
      <path
        d="M1 7h12m0 0L8 2m5 5L8 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* App                                                                 */
/* ------------------------------------------------------------------ */

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const handleSplashDone = useCallback(() => setShowSplash(false), []);
  const isMobile = useIsMobile();

  /* Section 1 */
  const section1Ref = useRef<HTMLElement | null>(null);
  const s1Cards = useRef<(HTMLElement | null)[]>([]);
  const s1Positions = useMaskPositions(section1Ref, s1Cards, 4);
  const s1ImageWidth = useImageWidth(HERO_IMAGE, s1Positions[0]?.sh ?? 0);
  const s1Focal = isMobile ? 0.7 : 0.8;
  // The first reveal waits for the splash so it is actually seen.
  const s1Reveal = useStaggeredReveal(4, 0.15, !showSplash);
  const setS1Container = s1Reveal.containerRef;
  const setS1Section = useCallback(
    (el: HTMLElement | null) => {
      section1Ref.current = el;
      setS1Container(el);
    },
    [setS1Container],
  );

  /* Section 2 */
  const section2Ref = useRef<HTMLElement | null>(null);
  const s2Cards = useRef<(HTMLElement | null)[]>([]);
  const s2Positions = useMaskPositions(section2Ref, s2Cards, 4);
  const s2ImageWidth = useImageWidth(SECTION2_IMAGE, s2Positions[0]?.sh ?? 0);
  const s2Focal = isMobile ? 0.65 : 0.8;
  const s2Reveal = useStaggeredReveal(4);
  const setS2Container = s2Reveal.containerRef;
  const setS2Section = useCallback(
    (el: HTMLElement | null) => {
      section2Ref.current = el;
      setS2Container(el);
    },
    [setS2Container],
  );

  /* Section 3 */
  const s3Reveal = useStaggeredReveal(4);

  return (
    <div className="bg-white">
      {showSplash && <SplashScreen onComplete={handleSplashDone} />}
      <Navbar />

      {/* ---------------- Section 1: hero ---------------- */}
      <section
        id="home"
        ref={setS1Section}
        className="relative flex h-screen w-full flex-col gap-1.5 overflow-hidden px-3 pt-24 pb-1.5 md:gap-2 md:px-5 md:pt-24 md:pb-2"
      >
        {featureBars.map((label, i) => (
          <MaskedCard
            key={label}
            bgImage={HERO_IMAGE}
            position={s1Positions[i]}
            imageWidth={s1ImageWidth}
            focalX={s1Focal}
            cardRef={(el) => {
              s1Cards.current[i] = el;
            }}
            style={s1Reveal.getAnimStyle(i)}
            className="relative h-14 w-full shrink-0 overflow-hidden rounded-xl md:h-20 md:rounded-2xl"
          >
            <span className="relative z-10 flex h-full items-center justify-center text-center text-lg font-bold text-black md:text-3xl">
              {label}
            </span>
          </MaskedCard>
        ))}

        <MaskedCard
          bgImage={HERO_IMAGE}
          position={s1Positions[3]}
          imageWidth={s1ImageWidth}
          focalX={s1Focal}
          cardRef={(el) => {
            s1Cards.current[3] = el;
          }}
          style={s1Reveal.getAnimStyle(3)}
          className="relative min-h-0 w-full flex-1 overflow-hidden rounded-xl md:rounded-2xl"
        >
          <p className="absolute top-4 left-4 z-10 max-w-[200px] text-xs leading-4 font-semibold text-black md:top-7 md:left-7 md:max-w-[300px] md:text-sm md:leading-5">
            We wish to provide professional dental services
            <br />
            that match the current technologies
          </p>

          <div className="absolute bottom-5 left-3 z-10 md:bottom-8 md:left-4">
            <span className="mb-1 block text-xs font-semibold text-black md:mb-2 md:text-sm">
              Trusted Dentist in West New York
            </span>
            <h1 className="text-[clamp(3rem,11vw,11rem)] leading-[0.79] font-bold tracking-tight text-black">
              Dental
              <br />
              Care
            </h1>
          </div>

          <span className="absolute right-4 bottom-6 z-10 text-xs font-semibold text-white md:right-8 md:bottom-10 md:text-sm">
            Free Consultation
          </span>
        </MaskedCard>
      </section>

      {/* ---------------- Section 2: smile gallery ---------------- */}
      <section
        id="gallery"
        ref={setS2Section}
        className="relative flex min-h-screen w-full flex-col gap-1.5 overflow-hidden px-3 pt-1.5 pb-1.5 md:h-screen md:gap-2 md:px-5 md:pt-2 md:pb-2"
      >
        <div className="grid min-h-0 flex-1 grid-cols-1 grid-rows-[auto_auto_auto_auto] gap-1.5 md:grid-cols-2 md:grid-rows-[1fr_1fr_0.8fr] md:gap-2">
          <MaskedCard
            bgImage={SECTION2_IMAGE}
            position={s2Positions[0]}
            imageWidth={s2ImageWidth}
            focalX={s2Focal}
            cardRef={(el) => {
              s2Cards.current[0] = el;
            }}
            style={s2Reveal.getAnimStyle(0)}
            className="relative min-h-[160px] overflow-hidden rounded-xl md:min-h-0 md:rounded-2xl"
          >
            <h2 className="absolute top-4 left-5 z-10 text-2xl font-bold text-white md:top-6 md:left-7 md:text-3xl md:text-black">
              Smile Gallery
            </h2>
            <p className="absolute bottom-4 left-5 z-10 text-xs font-semibold text-white md:bottom-6 md:left-7 md:text-sm md:text-black">
              Our cosmetic dental work
            </p>
          </MaskedCard>

          <MaskedCard
            bgImage={SECTION2_IMAGE}
            position={s2Positions[1]}
            imageWidth={s2ImageWidth}
            focalX={s2Focal}
            cardRef={(el) => {
              s2Cards.current[1] = el;
            }}
            style={s2Reveal.getAnimStyle(1)}
            className="relative min-h-[200px] overflow-hidden rounded-xl md:row-span-2 md:min-h-0 md:rounded-2xl"
          >
            <p className="absolute bottom-16 left-5 z-10 text-xs leading-4 font-semibold text-white md:bottom-20 md:left-7 md:text-sm md:leading-5">
              If you want a gorgeous smile,
              <br />
              call us to ask about a smile makeover.
            </p>
            <button
              type="button"
              className="absolute right-4 bottom-4 z-10 rounded-full bg-white px-5 py-3 text-base font-bold text-black transition-transform hover:scale-105 md:right-6 md:bottom-6 md:px-8 md:py-5 md:text-xl"
            >
              Call Us
            </button>
          </MaskedCard>

          <MaskedCard
            bgImage={SECTION2_IMAGE}
            position={s2Positions[2]}
            imageWidth={s2ImageWidth}
            focalX={s2Focal}
            cardRef={(el) => {
              s2Cards.current[2] = el;
            }}
            style={s2Reveal.getAnimStyle(2)}
            className="relative min-h-[160px] overflow-hidden rounded-xl md:min-h-0 md:rounded-2xl"
          >
            <h2 className="absolute top-4 left-5 z-10 text-[clamp(3rem,7vw,6rem)] leading-[0.9] font-bold text-white md:top-6 md:left-7 md:text-black">
              Smile
              <br />
              makeover
            </h2>
          </MaskedCard>

          <MaskedCard
            bgImage={SECTION2_IMAGE}
            position={s2Positions[3]}
            imageWidth={s2ImageWidth}
            focalX={s2Focal}
            cardRef={(el) => {
              s2Cards.current[3] = el;
            }}
            style={s2Reveal.getAnimStyle(3)}
            className="relative col-span-1 min-h-[200px] overflow-hidden rounded-xl md:col-span-2 md:min-h-0 md:rounded-2xl"
          >
            <div className="absolute inset-0 z-10 flex flex-wrap gap-1.5 p-2 md:flex-nowrap md:gap-2 md:p-3">
              {services.map((svc) => (
                <div
                  key={svc.name}
                  className={`flex min-w-[calc(50%-4px)] flex-1 flex-col justify-between rounded-xl p-3 md:min-w-0 md:rounded-2xl md:p-5 ${
                    svc.active ? 'bg-white/90 backdrop-blur-md' : 'bg-white/20 backdrop-blur-xl'
                  }`}
                >
                  <h3
                    className={`text-xl leading-[1.05] font-bold whitespace-pre-line md:text-4xl ${
                      svc.active ? 'text-black' : 'text-white'
                    }`}
                  >
                    {svc.name}
                  </h3>
                  {svc.num && (
                    <span
                      className={`flex h-8 w-8 items-center justify-center self-end rounded-full border text-xs font-semibold md:h-12 md:w-12 md:text-sm ${
                        svc.active ? 'border-black text-black' : 'border-white text-white'
                      }`}
                    >
                      {svc.num}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </MaskedCard>
        </div>
      </section>

      {/* ---------------- Section 3: implant dentistry ---------------- */}
      <section
        id="services"
        ref={s3Reveal.containerRef}
        className="flex min-h-screen w-full flex-col gap-1.5 overflow-hidden px-3 pt-1.5 pb-1.5 md:h-screen md:gap-2 md:px-5 md:pt-2 md:pb-2"
      >
        <div className="grid min-h-0 flex-1 grid-cols-1 gap-1.5 md:grid-cols-2 md:gap-2">
          <div className="flex flex-col gap-1.5 md:gap-2">
            <div
              style={s3Reveal.getAnimStyle(0)}
              className="flex min-h-[180px] flex-[1.2] flex-col justify-between rounded-xl bg-stone-50 p-5 md:min-h-0 md:rounded-2xl md:p-7"
            >
              <h2 className="text-[clamp(3rem,7vw,6.5rem)] leading-[0.95] font-bold text-black">
                Implant
                <br />
                Dentistry
              </h2>
              <p className="text-xs font-semibold text-black md:text-sm">Restore Missing Teeth</p>
            </div>

            <div
              style={s3Reveal.getAnimStyle(1)}
              className="flex min-h-[140px] flex-1 gap-1.5 md:min-h-0 md:gap-2"
            >
              <div className="flex-1 overflow-hidden rounded-xl md:rounded-2xl">
                <img
                  src={SECTION3_IMG1}
                  alt="Dental implant procedure"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex-1 overflow-hidden rounded-xl md:rounded-2xl">
                <img
                  src={SECTION3_IMG2}
                  alt="Dental restoration"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div
              style={s3Reveal.getAnimStyle(2)}
              className="flex min-h-[160px] flex-[0.8] items-end justify-between rounded-xl bg-zinc-200 p-5 md:min-h-0 md:rounded-2xl md:p-7"
            >
              <div>
                <p className="mb-2 text-xs font-semibold text-black md:mb-3 md:text-sm">
                  Consultation
                </p>
                <h3 className="text-xl leading-6 font-bold text-black md:text-3xl md:leading-8">
                  Dental
                  <br />
                  Restoration
                  <br />
                  Services
                </h3>
              </div>
              <button
                type="button"
                className="rounded-full bg-white px-5 py-3 text-base font-bold text-black transition-transform hover:scale-105 md:px-8 md:py-5 md:text-xl"
              >
                Book Online
              </button>
            </div>
          </div>

          <div
            style={s3Reveal.getAnimStyle(3)}
            className="relative min-h-[350px] overflow-hidden rounded-xl md:min-h-0 md:rounded-2xl"
          >
            <img src={SECTION3_BG} alt="Smiling patient" className="h-full w-full object-cover" />

            <div className="absolute right-3 bottom-3 left-3 flex gap-1.5 md:right-5 md:bottom-5 md:left-5 md:gap-2">
              <div className="flex h-36 flex-1 flex-col justify-between rounded-xl bg-white p-3 md:h-52 md:rounded-2xl md:p-5">
                <h4 className="text-lg leading-5 font-bold text-black md:text-2xl md:leading-7">
                  The Process
                  <br />
                  of Installing
                  <br />
                  Implants
                </h4>
                <span className="flex h-9 w-9 items-center justify-center self-end rounded-full border border-black md:h-12 md:w-12">
                  <ArrowIcon />
                </span>
              </div>

              <div className="flex h-36 flex-1 flex-col justify-between rounded-xl bg-white/20 p-3 backdrop-blur-xl md:h-52 md:rounded-2xl md:p-5">
                <h4 className="text-lg leading-5 font-bold text-white md:text-2xl md:leading-7">
                  Caring
                  <br />
                  for Dental
                  <br />
                  Implants
                </h4>
                <span className="flex h-9 w-9 items-center justify-center self-end rounded-full border border-white md:h-12 md:w-12">
                  <ArrowIcon className="text-white" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
