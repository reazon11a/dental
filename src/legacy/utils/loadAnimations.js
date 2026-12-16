let animationModules;

export function loadAnimations() {
  if (!animationModules) {
    animationModules = Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger'),
    ]).then(([gsapModule, scrollTriggerModule]) => {
      const { gsap } = gsapModule;
      gsap.registerPlugin(scrollTriggerModule.ScrollTrigger);
      return { gsap, ScrollTrigger: scrollTriggerModule.ScrollTrigger };
    });
  }

  return animationModules;
}
