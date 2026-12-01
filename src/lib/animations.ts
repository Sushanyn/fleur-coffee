import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export let globalLenis: Lenis | null = null;

export function initAnimations() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Initialize Lenis smooth scroll without locking page height or touch events
  if (!prefersReducedMotion) {
    try {
      globalLenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        touchMultiplier: 1.8,
      });

      // Synchronize ScrollTrigger with Lenis
      globalLenis.on('scroll', ScrollTrigger.update);

      const rafCallback = (time: number) => {
        globalLenis?.raf(time * 1000);
      };
      gsap.ticker.add(rafCallback);
      gsap.ticker.lagSmoothing(0);
    } catch (e) {
      console.warn("Lenis fallback to native smooth scroll", e);
    }
  }

  // Smooth scroll for nav anchor links
  const handleAnchorClick = (e: MouseEvent) => {
    const target = (e.target as HTMLElement).closest('a');
    if (target && target.hash && target.hash.startsWith('#')) {
      const targetElem = document.querySelector(target.hash);
      if (targetElem) {
        e.preventDefault();
        if (globalLenis) {
          globalLenis.scrollTo(targetElem as HTMLElement, { offset: -70, duration: 1.2 });
        } else {
          targetElem.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  };
  document.addEventListener('click', handleAnchorClick);

  // Sticky nav hide on scroll down, show on scroll up
  const nav = document.querySelector('.header-nav');
  let lastScrollY = window.scrollY;

  const handleNavScroll = () => {
    const currentScrollY = window.scrollY;
    if (nav) {
      if (currentScrollY > 120 && currentScrollY > lastScrollY) {
        nav.classList.add('nav-hidden');
      } else {
        nav.classList.remove('nav-hidden');
      }
    }
    lastScrollY = currentScrollY;
  };
  window.addEventListener('scroll', handleNavScroll, { passive: true });

  if (prefersReducedMotion) {
    return () => {
      window.removeEventListener('scroll', handleNavScroll);
      document.removeEventListener('click', handleAnchorClick);
    };
  }

  // Hero Entrance
  const heroTL = gsap.timeline({ defaults: { ease: "power4.out" } });
  heroTL
    .fromTo(".hero-brand-letter", 
      { y: "115%", opacity: 0 }, 
      { y: "0%", opacity: 1, duration: 0.8, stagger: 0.03, delay: 0.1 }
    )
    .fromTo(".hero-logo-slot", 
      { scale: 0.6, opacity: 0 }, 
      { scale: 1, opacity: 1, duration: 0.5 }, 
      "-=0.4"
    )
    .fromTo(".hero-product-main", 
      { scale: 0.9, y: 30, opacity: 0 }, 
      { scale: 1, y: 0, opacity: 1, duration: 1.0, ease: "power3.out" }, 
      "-=0.5"
    )
    .fromTo(".hero-ingredient", 
      { scale: 0.6, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.8, stagger: 0.06, ease: "back.out(1.4)" }, 
      "-=0.7"
    );

  // Idle Floating Animation for Ingredients
  document.querySelectorAll('.floating-ingredient').forEach((el, index) => {
    const depth = (index % 3) + 1;
    gsap.to(el, {
      y: `+=${14 * depth}`,
      rotation: `+=${4 * (index % 2 === 0 ? 1 : -1)}`,
      duration: 5 + index * 1.2,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true
    });
  });

  // Story highlight scrub
  const storyWords = document.querySelectorAll('.story-word');
  if (storyWords.length > 0) {
    gsap.fromTo(storyWords,
      { opacity: 0.2, color: "#444446" },
      {
        opacity: 1,
        color: "#f5f5f7",
        stagger: 0.04,
        scrollTrigger: {
          trigger: ".story-container",
          start: "top 75%",
          end: "bottom 60%",
          scrub: 0.8,
        }
      }
    );
  }

  return () => {
    window.removeEventListener('scroll', handleNavScroll);
    document.removeEventListener('click', handleAnchorClick);
    globalLenis?.destroy();
    ScrollTrigger.getAll().forEach(t => t.kill());
  };
}
