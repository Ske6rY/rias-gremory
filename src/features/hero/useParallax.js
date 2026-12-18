import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function useParallax(container) {
    useGSAP(
        () => {
            const section = container.current;

            if (!section) return;

            const mm = gsap.matchMedia();

            mm.add(
                '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
                () => {
                    const layers = [
                        {
                            element: section.querySelector('.hero-glow'),
                            strength: 4,
                        },

                        {
                            element: section.querySelector('.hero-magic'),
                            strength: 12,
                        },

                        {
                            element: section.querySelector('.hero-particles'),
                            strength: 18,
                        },

                        {
                            element: section.querySelector('.hero-character img'),
                            strength: 25,
                        },
                    ]
                        .filter((layer) => layer.element)
                        .map((layer) => ({
                            ...layer,

                            moveX: gsap.quickTo(layer.element, 'x', {
                                duration: 0.8,
                                ease: 'power3.out',
                            }),

                            moveY: gsap.quickTo(layer.element, 'y', {
                                duration: 0.8,
                                ease: 'power3.out',
                            }),
                        }));

                    function handleMouseMove(event) {
                        const rect = section.getBoundingClientRect();

                        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;

                        const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

                        layers.forEach((layer) => {
                            layer.moveX(x * layer.strength);

                            layer.moveY(y * layer.strength);
                        });
                    }

                    function resetPosition() {
                        layers.forEach((layer) => {
                            layer.moveX(0);
                            layer.moveY(0);
                        });
                    }

                    section.addEventListener('pointermove', handleMouseMove);

                    section.addEventListener('pointerleave', resetPosition);

                    return () => {
                        section.removeEventListener('pointermove', handleMouseMove);

                        section.removeEventListener('pointerleave', resetPosition);

                        layers.forEach((layer) => {
                            gsap.killTweensOf(layer.element);

                            gsap.set(layer.element, {
                                x: 0,
                                y: 0,
                            });
                        });
                    };
                }
            );

            return () => mm.revert();
        },
        {
            scope: container,
        }
    );
}
