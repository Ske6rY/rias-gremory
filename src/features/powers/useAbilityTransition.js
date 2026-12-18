import { useRef, useState, useLayoutEffect } from 'react';
import gsap from 'gsap';

export default function useAbilityTransition(container, activePower, setActivePower) {
    const timelineRef = useRef(null);

    const transitioningRef = useRef(false);

    const pendingPowerRef = useRef(null);

    const [isTransitioning, setIsTransitioning] = useState(false);

    /* ========================================
       TRANSIÇÃO DE SAÍDA
    ======================================== */

    function transitionTo(powerId) {
        if (powerId === activePower || transitioningRef.current) return;

        const section = container.current;

        if (!section) return;

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (reducedMotion) {
            setActivePower(powerId);

            return;
        }

        transitioningRef.current = true;

        setIsTransitioning(true);

        pendingPowerRef.current = powerId;

        const character = section.querySelector('.ability-character');

        const symbol = section.querySelector('.ability-symbol-layer');

        const information = section.querySelector('.ability-information');

        const aura = section.querySelector('.ability-character-aura');

        timelineRef.current = gsap.timeline({
            defaults: {
                ease: 'power2.inOut',
            },

            onComplete: () => {
                setActivePower(powerId);
            },
        });

        timelineRef.current

            .to(
                character,
                {
                    opacity: 0,
                    x: -40,
                    scale: 0.96,
                    filter: 'blur(12px)',
                    duration: 0.45,
                },
                0
            )

            .to(
                symbol,
                {
                    opacity: 0,
                    scale: 0.8,
                    duration: 0.45,
                },
                0
            )

            .to(
                information,
                {
                    opacity: 0,
                    x: 30,
                    filter: 'blur(6px)',
                    duration: 0.35,
                },
                0
            )

            .to(
                aura,
                {
                    visibility: 'hidden',
                    duration: 0,
                },
                0.35
            );
    }

    /* ========================================
       TRANSIÇÃO DE ENTRADA
    ======================================== */

    useLayoutEffect(() => {
        if (pendingPowerRef.current !== activePower) {
            return;
        }

        const section = container.current;

        if (!section) return;

        const character = section.querySelector('.ability-character');

        const symbol = section.querySelector('.ability-symbol-layer');

        const information = section.querySelector('.ability-information');

        const aura = section.querySelector('.ability-character-aura');

        const timeline = gsap.timeline({
            defaults: {
                ease: 'power3.out',
            },

            onComplete: () => {
                gsap.set([character, symbol, information], {
                    clearProps: 'opacity,transform,filter',
                });

                transitioningRef.current = false;

                pendingPowerRef.current = null;

                setIsTransitioning(false);
            },
        });

        timelineRef.current = timeline;

        timeline

            .set(
                aura,
                {
                    visibility: 'visible',
                },
                0
            )

            .fromTo(
                symbol,
                {
                    opacity: 0,
                    scale: 0.8,
                },
                {
                    opacity: 0.4,
                    scale: 1,
                    duration: 1.1,
                },
                0
            )

            .fromTo(
                character,
                {
                    opacity: 0,
                    x: 40,
                    scale: 0.96,
                    filter: 'blur(12px)',
                },
                {
                    opacity: 1,
                    x: 0,
                    scale: 1,
                    filter: 'blur(0px)',
                    duration: 0.9,
                },
                0.1
            )

            .fromTo(
                information,
                {
                    opacity: 0,
                    x: 30,
                    filter: 'blur(6px)',
                },
                {
                    opacity: 1,
                    x: 0,
                    filter: 'blur(0px)',
                    duration: 0.8,
                },
                0.2
            );

        return () => timeline.kill();
    }, [activePower, container]);

    /* ========================================
       LIMPEZA
    ======================================== */

    useLayoutEffect(() => {
        return () => {
            timelineRef.current?.kill();
        };
    }, []);

    return {
        transitionTo,
        isTransitioning,
    };
}
