import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

import './Cursor.css';

export default function Cursor() {
    const dot = useRef(null);
    const ring = useRef(null);

    useGSAP(() => {
        const mm = gsap.matchMedia();

        mm.add(
            '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
            () => {
                const elements = [dot.current, ring.current];

                gsap.set(elements, {
                    xPercent: -50,
                    yPercent: -50,
                    opacity: 0,
                });

                const ringX = gsap.quickTo(ring.current, 'x', {
                    duration: 0.45,
                    ease: 'power3.out',
                });

                const ringY = gsap.quickTo(ring.current, 'y', {
                    duration: 0.45,
                    ease: 'power3.out',
                });

                let visible = false;
                let hovering = false;

                function moveCursor(event) {
                    if (event.pointerType === 'touch') return;

                    const { clientX, clientY } = event;

                    gsap.set(dot.current, {
                        x: clientX,
                        y: clientY,
                    });

                    if (!visible) {
                        gsap.set(ring.current, {
                            x: clientX,
                            y: clientY,
                        });

                        gsap.to(elements, {
                            opacity: 1,
                            duration: 0.2,
                            overwrite: 'auto',
                        });

                        visible = true;

                        document.documentElement.classList.add('custom-cursor-active');
                    }

                    ringX(clientX);
                    ringY(clientY);

                    const interactive =
                        event.target instanceof Element &&
                        event.target.closest('a, button, [role="button"], [data-cursor="hover"]');

                    if (Boolean(interactive) !== hovering) {
                        hovering = Boolean(interactive);

                        gsap.to(ring.current, {
                            scale: hovering ? 1.8 : 1,
                            duration: 0.35,
                            ease: 'power3.out',
                            overwrite: 'auto',
                        });
                    }
                }

                function hideCursor() {
                    visible = false;

                    gsap.to(elements, {
                        opacity: 0,
                        duration: 0.2,
                        overwrite: 'auto',
                    });

                    document.documentElement.classList.remove('custom-cursor-active');
                }

                function pressCursor() {
                    gsap.to(ring.current, {
                        scale: 0.7,
                        duration: 0.15,
                        overwrite: 'auto',
                    });
                }

                function releaseCursor() {
                    gsap.to(ring.current, {
                        scale: hovering ? 1.8 : 1,
                        duration: 0.3,
                        ease: 'power3.out',
                        overwrite: 'auto',
                    });
                }

                window.addEventListener('pointermove', moveCursor);

                document.documentElement.addEventListener('pointerleave', hideCursor);

                window.addEventListener('blur', hideCursor);

                window.addEventListener('pointerdown', pressCursor);

                window.addEventListener('pointerup', releaseCursor);

                return () => {
                    window.removeEventListener('pointermove', moveCursor);

                    document.documentElement.removeEventListener('pointerleave', hideCursor);

                    window.removeEventListener('blur', hideCursor);

                    window.removeEventListener('pointerdown', pressCursor);

                    window.removeEventListener('pointerup', releaseCursor);

                    gsap.killTweensOf(elements);

                    document.documentElement.classList.remove('custom-cursor-active');
                };
            }
        );

        return () => mm.revert();
    });

    return (
        <div className="cursor" aria-hidden="true">
            <div className="cursor-dot" ref={dot} />

            <div className="cursor-ring" ref={ring} />
        </div>
    );
}
