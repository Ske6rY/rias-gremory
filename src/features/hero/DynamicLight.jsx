import { useRef } from 'react';

import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

import './DynamicLight.css';

export default function DynamicLight({ container }) {
    const lightRef = useRef(null);

    useGSAP(
        () => {
            const section = container.current;
            const light = lightRef.current;

            if (!section || !light) return;

            const mm = gsap.matchMedia();

            mm.add(
                '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
                () => {
                    gsap.set(light, {
                        xPercent: -50,
                        yPercent: -50,
                        opacity: 0,
                    });

                    const moveX = gsap.quickTo(light, 'x', {
                        duration: 1.2,
                        ease: 'power3.out',
                    });

                    const moveY = gsap.quickTo(light, 'y', {
                        duration: 1.2,
                        ease: 'power3.out',
                    });

                    let active = false;

                    function handleMove(event) {
                        if (event.pointerType === 'touch') {
                            return;
                        }

                        const rect = section.getBoundingClientRect();

                        const x = event.clientX - rect.left;
                        const y = event.clientY - rect.top;

                        if (!active) {
                            active = true;

                            gsap.set(light, { x, y });

                            gsap.to(light, {
                                opacity: 1,
                                duration: 0.8,
                                overwrite: 'auto',
                            });
                        }

                        moveX(x);
                        moveY(y);
                    }

                    function handleLeave() {
                        active = false;

                        gsap.to(light, {
                            opacity: 0,
                            duration: 1,
                            overwrite: 'auto',
                        });
                    }

                    section.addEventListener('pointermove', handleMove);

                    section.addEventListener('pointerleave', handleLeave);

                    return () => {
                        section.removeEventListener('pointermove', handleMove);

                        section.removeEventListener('pointerleave', handleLeave);

                        gsap.killTweensOf(light);

                        gsap.set(light, {
                            opacity: 0,
                        });
                    };
                }
            );

            return () => mm.revert();
        },
        {
            scope: lightRef,
        }
    );

    return <div className="dynamic-light" ref={lightRef} aria-hidden="true" />;
}
