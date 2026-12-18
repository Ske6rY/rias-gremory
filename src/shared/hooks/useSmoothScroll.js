import { useEffect } from 'react';

import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);

export default function useSmoothScroll(enabled = true) {
    useEffect(() => {
        if (!enabled) return;

        const preference = window.matchMedia('(prefers-reduced-motion: reduce)');

        let lenis = null;
        let update = null;

        function destroy() {
            if (update) {
                gsap.ticker.remove(update);
                update = null;
            }

            if (lenis) {
                lenis.destroy();
                lenis = null;
            }
        }

        function initialize() {
            destroy();

            if (preference.matches) return;

            lenis = new Lenis({
                lerp: 0.08,

                smoothWheel: true,

                wheelMultiplier: 1,

                touchMultiplier: 1,

                syncTouch: false,

                autoRaf: false,
                anchors: true,
            });

            lenis.on('scroll', ScrollTrigger.update);

            update = (time) => {
                lenis.raf(time * 1000);
            };

            gsap.ticker.add(update);

            ScrollTrigger.refresh();
        }

        initialize();

        preference.addEventListener('change', initialize);

        return () => {
            preference.removeEventListener('change', initialize);

            destroy();
        };
    }, [enabled]);
}
