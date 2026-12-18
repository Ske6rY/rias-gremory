import gsap from 'gsap';

import { useGSAP } from '@gsap/react';

export default function useTilt(container, strength = 6) {
    useGSAP(
        () => {
            const element = container.current;

            if (!element) return;

            const target = element.querySelector('[data-tilt]');

            if (!target) return;

            const mm = gsap.matchMedia();

            mm.add(
                '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
                () => {
                    gsap.set(target, {
                        transformOrigin: 'center center',

                        rotationX: 0,

                        rotationY: 0,
                    });

                    const rotateX = gsap.quickTo(target, 'rotationX', {
                        duration: 0.8,
                        ease: 'power3.out',
                    });

                    const rotateY = gsap.quickTo(target, 'rotationY', {
                        duration: 0.8,
                        ease: 'power3.out',
                    });

                    function handleMove(event) {
                        if (event.pointerType === 'touch') {
                            return;
                        }

                        const rect = element.getBoundingClientRect();

                        const x = (event.clientX - rect.left) / rect.width - 0.5;

                        const y = (event.clientY - rect.top) / rect.height - 0.5;

                        rotateX(-y * strength * 2);

                        rotateY(x * strength * 2);
                    }

                    function handleLeave() {
                        rotateX(0);

                        rotateY(0);
                    }

                    element.addEventListener('pointermove', handleMove);

                    element.addEventListener('pointerleave', handleLeave);

                    return () => {
                        element.removeEventListener('pointermove', handleMove);

                        element.removeEventListener('pointerleave', handleLeave);

                        gsap.killTweensOf(target);

                        gsap.set(target, {
                            rotationX: 0,

                            rotationY: 0,
                        });
                    };
                }
            );

            return () => mm.revert();
        },
        {
            scope: container,

            dependencies: [strength],

            revertOnUpdate: true,
        }
    );
}
