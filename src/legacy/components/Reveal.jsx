import { useLayoutEffect, useRef } from 'react';
import { loadAnimations } from '../utils/loadAnimations';

export function Reveal({ as: Element = 'div', children, className = '', delay = 0 }) {
  const revealRef = useRef(null);

  useLayoutEffect(() => {
    const element = revealRef.current;
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    let cancelled = false;
    let revertAnimation = () => {};

    loadAnimations()
      .then(({ gsap }) => {
        if (cancelled) return;
        const context = gsap.context(() => {
          const reveal = gsap.fromTo(
            element,
            { autoAlpha: 0, y: 18 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.72,
              delay,
              ease: 'power3.out',
              immediateRender: false,
              scrollTrigger: {
                trigger: element,
                start: 'top 88%',
                once: true,
              },
            },
          );

          if (reveal.scrollTrigger?.progress > 0) {
            reveal.progress(1);
          }
        }, element);
        revertAnimation = () => context.revert();
      })
      .catch((error) => {
        if (!cancelled) {
          console.error('Unable to load dental section animations.', error);
        }
      });

    return () => {
      cancelled = true;
      revertAnimation();
    };
  }, [delay]);

  return (
    <Element ref={revealRef} className={className}>
      {children}
    </Element>
  );
}
