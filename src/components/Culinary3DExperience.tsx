import { Component, MouseEvent, ReactNode, Suspense, lazy, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { restaurantConfig } from '../config/restaurantConfig';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { SectionHeading } from './SectionHeading';

gsap.registerPlugin(ScrollTrigger);

const LazyFloatingVegetables = lazy(() => import('./FloatingVegetablesBackdrop'));

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

function detectWebGLProfile(): { supported: boolean; isSoftwareGl: boolean } {
  if (typeof document === 'undefined') {
    return { supported: false, isSoftwareGl: false };
  }
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return { supported: false, isSoftwareGl: false };
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return { supported: true, isSoftwareGl };
  } catch {
    return { supported: false, isSoftwareGl: false };
  }
}

export function Culinary3DExperience() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgLayerRef = useRef<HTMLDivElement | null>(null);
  const floatLeftRef = useRef<HTMLDivElement | null>(null);
  const floatCenterRef = useRef<HTMLDivElement | null>(null);
  const floatRightRef = useRef<HTMLDivElement | null>(null);
  const floatTopRightRef = useRef<HTMLDivElement | null>(null);

  const prefersReducedMotion = usePrefersReducedMotion();
  const [webglProfile] = useState(() => detectWebGLProfile());
  const [inProximity, setInProximity] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mouseTilt, setMouseTilt] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  // Lazy mount 3D background vegetables when section approaches viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInProximity(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: '450px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // GSAP ScrollTrigger parallax depth for the floating food & 3D vegetables
  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          setScrollProgress(self.progress);
        },
      });

      if (bgLayerRef.current) {
        gsap.fromTo(
          bgLayerRef.current,
          { yPercent: -6, scale: 1.08 },
          {
            yPercent: 6,
            scale: 1.02,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      if (floatLeftRef.current) {
        gsap.fromTo(
          floatLeftRef.current,
          { y: 45, rotate: -2 },
          {
            y: -45,
            rotate: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      if (floatCenterRef.current) {
        gsap.fromTo(
          floatCenterRef.current,
          { y: 24 },
          {
            y: -28,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      if (floatRightRef.current) {
        gsap.fromTo(
          floatRightRef.current,
          { y: 65, rotate: 2 },
          {
            y: -55,
            rotate: -1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      if (floatTopRightRef.current) {
        gsap.fromTo(
          floatTopRightRef.current,
          { y: -30 },
          {
            y: 40,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handlePointerMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseTilt({ x: nx * 14, y: ny * -14 });
  };

  const resetPointer = () => {
    setMouseTilt({ x: 0, y: 0 });
  };

  const canRender3DBackground =
    webglProfile.supported && !prefersReducedMotion && inProximity;

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative scroll-mt-20 border-t border-[#C9A461]/15 bg-[#090807] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            indexLabel="03"
            eyebrow="Floating Culinary Composition"
            title="Layered Depth from Kitchen Flame to Table"
            subtitle="Authentic dishes framed against floating 3D bell peppers, heirloom tomatoes, red onions, green chillies, and fresh herbs drifting in depth."
          />

          <p className="text-xs text-[#A89E8E]">
            Scroll &amp; hover to shift 3D depth
          </p>
        </div>

        <div className="mt-10">
          <div
            onMouseMove={handlePointerMove}
            onMouseLeave={resetPointer}
            className="relative min-h-[540px] sm:min-h-[640px] w-full overflow-hidden border border-[#C9A461]/20 bg-[#090807]"
          >
            {/* Atmospheric Dark Steaming Background Image */}
            <div ref={bgLayerRef} className="absolute inset-0 will-change-transform">
              <img
                src={restaurantConfig.stills.v03Steam}
                alt="Steaming stoneware paneer curry in warm candlelight"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover opacity-30 blur-[2px]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-[#090807]/85 via-[#090807]/40 to-[#090807]/90"
              />
            </div>

            {/* 3D Floating Vegetables Background Layer */}
            {canRender3DBackground && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-[5]"
              >
                <CanvasErrorBoundary>
                  <Suspense fallback={null}>
                    <LazyFloatingVegetables
                      scrollProgress={scrollProgress}
                      mouseTilt={mouseTilt}
                      isSoftwareGl={webglProfile.isSoftwareGl}
                    />
                  </Suspense>
                </CanvasErrorBoundary>
              </div>
            )}

            {/* Foreground Floating Real Food Photography Composition */}
            <div
              className="relative z-10 mx-auto grid h-full max-w-6xl grid-cols-1 lg:grid-cols-12 items-center gap-6 px-5 py-12 sm:px-10 sm:py-16 transition-transform duration-300 ease-out"
              style={{
                transform: prefersReducedMotion
                  ? undefined
                  : `perspective(1200px) rotateY(${(mouseTilt.x * 0.25).toFixed(2)}deg) rotateX(${(mouseTilt.y * 0.25).toFixed(2)}deg)`,
              }}
            >
              {/* Floating Left Dish: Copper Kadhai Flame */}
              <div
                ref={floatLeftRef}
                className="lg:col-span-3 hidden lg:block will-change-transform"
              >
                <figure className="overflow-hidden border border-[#C9A461]/30 bg-[#12100E] shadow-2xl">
                  <img
                    src={restaurantConfig.stills.v02Flame}
                    alt="Copper kadhai spices and paneer over open flame"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <figcaption className="px-4 py-3 text-xs text-[#DFBE7D]">
                    Open-Flame Copper Kadhai
                  </figcaption>
                </figure>
              </div>

              {/* Floating Center Focal Dish: Signature Paneer Finish */}
              <div
                ref={floatCenterRef}
                className="lg:col-span-6 will-change-transform"
              >
                <figure className="overflow-hidden border border-[#C9A461]/45 bg-[#12100E] shadow-[0_30px_80px_rgba(0,0,0,0.85)]">
                  <img
                    src={restaurantConfig.stills.v03Hand}
                    alt="Chef finishing signature butter paneer curry with fresh coriander"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <figcaption className="flex items-center justify-between gap-4 px-5 py-4">
                    <div>
                      <p className="text-[11px] tracking-[0.18em] text-[#C9A461]">
                        Signature Presentation
                      </p>
                      <p className="mt-0.5 font-serif text-xl sm:text-2xl text-[#F3ECE0]">
                        Cultured Butter Paneer &amp; Coriander
                      </p>
                    </div>
                    <span className="hidden sm:inline text-xs text-[#A89E8E]">
                      Stoneware Vessel
                    </span>
                  </figcaption>
                </figure>
              </div>

              {/* Floating Right Stack: Coriander Garnish + Rabri Finale */}
              <div className="lg:col-span-3 flex flex-col gap-5">
                <div
                  ref={floatTopRightRef}
                  className="hidden lg:block will-change-transform"
                >
                  <figure className="overflow-hidden border border-[#C9A461]/25 bg-[#12100E] shadow-xl">
                    <img
                      src={restaurantConfig.stills.v02Garnish}
                      alt="Fresh coriander and julienned ginger garnish over curry"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </figure>
                </div>

                <div ref={floatRightRef} className="will-change-transform">
                  <figure className="overflow-hidden border border-[#C9A461]/30 bg-[#12100E] shadow-2xl">
                    <img
                      src={restaurantConfig.stills.v04Pour}
                      alt="Saffron rabri poured over silver-leaf gulab jamun"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <figcaption className="px-4 py-3 text-xs text-[#DFBE7D]">
                      Saffron Rabri &amp; Gulab Jamun
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
