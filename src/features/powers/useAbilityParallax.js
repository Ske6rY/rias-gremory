import gsap from 'gsap';

import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

export default function useAbilityParallax(container) {
    useGSAP(
        () => {
            const section = container.current;

            if (!section) return;

            const mm = gsap.matchMedia();

            mm.add(
                '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
                () => {
                    const image = section.querySelector('.ability-character img');

                    if (!image) return;

                    const moveX = gsap.quickTo(image, 'x', {
                        duration: 0.8,

                        ease: 'power3.out',
                    });

                    const moveY = gsap.quickTo(image, 'y', {
                        duration: 0.8,

                        ease: 'power3.out',
                    });

                    function handleMove(event) {
                        const rect = section.getBoundingClientRect();

                        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;

                        const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

                        moveX(x * 18);

                        moveY(y * 12);
                    }

                    function handleLeave() {
                        moveX(0);

                        moveY(0);
                    }

                    section.addEventListener('pointermove', handleMove);

                    section.addEventListener('pointerleave', handleLeave);

                    return () => {
                        section.removeEventListener('pointermove', handleMove);

                        section.removeEventListener('pointerleave', handleLeave);

                        moveX.tween.kill();

                        moveY.tween.kill();

                        gsap.set(image, {
                            clearProps: 'transform',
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
