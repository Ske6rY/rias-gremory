import gsap from 'gsap';

import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function useScrollReveal(container) {
    useGSAP(
        () => {
            const section = container.current;

            if (!section) return;

            const mm = gsap.matchMedia();

            mm.add('(prefers-reduced-motion: no-preference)', () => {
                const elements = section.querySelectorAll('[data-reveal]');

                elements.forEach((element) => {
                    const type = element.dataset.reveal;

                    const delay = Number(element.dataset.delay) || 0;

                    const duration = Number(element.dataset.duration) || 1.2;

                    const animations = {
                        up: {
                            y: 60,
                            opacity: 0,
                        },

                        down: {
                            y: -60,
                            opacity: 0,
                        },

                        left: {
                            x: -60,
                            opacity: 0,
                        },

                        right: {
                            x: 60,
                            opacity: 0,
                        },

                        fade: {
                            opacity: 0,
                        },

                        blur: {
                            y: 30,
                            opacity: 0,
                            filter: 'blur(8px)',
                        },

                        scale: {
                            scale: 0.85,
                            opacity: 0,
                        },

                        line: {
                            scaleX: 0,
                            transformOrigin: 'left center',
                        },

                        mask: {
                            clipPath: 'inset(100% 0% 0% 0%)',
                        },
                    };

                    gsap.from(element, {
                        ...(animations[type] || animations.up),

                        duration,

                        delay,

                        ease: 'power3.out',

                        scrollTrigger: {
                            trigger: element,

                            start: 'top 90%',

                            toggleActions: 'play none none none',

                            once: true,
                        },
                    });
                });
            });

            return () => mm.revert();
        },
        {
            scope: container,
        }
    );
}
