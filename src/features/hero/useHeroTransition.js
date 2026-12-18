import gsap from 'gsap';

import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function useHeroTransition(container) {
    useGSAP(
        () => {
            const section = container.current;

            if (!section) return;

            const mm = gsap.matchMedia();

            mm.add('(prefers-reduced-motion: no-preference)', () => {
                const timeline = gsap.timeline({
                    scrollTrigger: {
                        trigger: section,

                        start: 'top top',

                        end: 'bottom top',

                        scrub: 1.2,

                        invalidateOnRefresh: true,
                    },
                });

                /* =================================
                   SAÍDA DOS TEXTOS
                ================================= */

                timeline.fromTo(
                    '.hero-content',
                    {
                        y: 0,
                        opacity: 1,
                    },
                    {
                        y: -100,
                        opacity: 0,
                        ease: 'none',
                    },
                    0
                );

                /* =================================
                   MOVIMENTO DA PERSONAGEM
                ================================= */

                timeline.fromTo(
                    '.hero-character',
                    {
                        xPercent: 0,
                        opacity: 1,
                    },
                    {
                        xPercent: 12,
                        opacity: 0,
                        ease: 'none',
                    },
                    0
                );

                /* =================================
                   CÍRCULO MÁGICO
                ================================= */

                timeline.fromTo(
                    '.hero-magic svg',
                    {
                        scale: 1,
                        opacity: 1,
                    },
                    {
                        scale: 1.5,
                        opacity: 0,
                        ease: 'none',
                    },
                    0
                );

                /* =================================
                   PARTÍCULAS
                ================================= */

                timeline.fromTo(
                    '.hero-particles',
                    {
                        opacity: 1,
                    },
                    {
                        opacity: 0,
                        ease: 'none',
                    },
                    0
                );

                /* =================================
                   ESCURECIMENTO DO CENÁRIO
                ================================= */

                timeline.fromTo(
                    '.hero-transition',
                    {
                        opacity: 0,
                    },
                    {
                        opacity: 1,
                        ease: 'none',
                    },
                    0
                );
            });

            return () => mm.revert();
        },
        {
            scope: container,
        }
    );
}
