import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

import MagicCircle from './MagicCircle.jsx';
import './Preloader.css';

gsap.registerPlugin(useGSAP);

export default function Preloader({ onComplete }) {
    const container = useRef(null);
    const [progress, setProgress] = useState(0);

    useGSAP(
        () => {
            const mm = gsap.matchMedia();

            mm.add(
                {
                    motion: '(prefers-reduced-motion: no-preference)',
                    reduced: '(prefers-reduced-motion: reduce)',
                },
                (context) => {
                    const { reduced } = context.conditions;

                    if (reduced) {
                        onComplete();
                        return;
                    }

                    const counter = { value: 0 };

                    const timeline = gsap.timeline({
                        onComplete: onComplete,
                    });

                    timeline

                        .from('.preloader-content', {
                            opacity: 0,
                            scale: 0.85,
                            duration: 0.8,
                            ease: 'power2.out',
                        })

                        .to(
                            counter,
                            {
                                value: 100,
                                duration: 1.65,
                                ease: 'power2.inOut',

                                onUpdate: () => {
                                    setProgress(Math.round(counter.value));
                                },
                            },
                            '-=0.3'
                        )

                        .to('.preloader-emblem', {
                            scale: 1.15,
                            filter: 'brightness(2)',
                            duration: 0.4,
                            ease: 'power2.in',
                        })

                        .to('.preloader-content', {
                            opacity: 0,
                            scale: 1.4,
                            filter: 'blur(12px)',
                            duration: 0.6,
                            ease: 'power3.in',
                        })

                        .to(
                            container.current,
                            {
                                opacity: 0,
                                duration: 0.7,
                                ease: 'power2.inOut',
                            },
                            '-=0.2'
                        );
                }
            );

            return () => mm.revert();
        },
        { scope: container }
    );

    return (
        <div className="preloader" ref={container}>
            <div className="preloader-content">
                <div className="preloader-emblem">
                    <MagicCircle />
                </div>

                <span className="preloader-title">Invocando</span>

                <div
                    className="preloader-track"
                    role="progressbar"
                    aria-label="Animação de introdução"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={progress}
                >
                    <div className="preloader-bar" style={{ width: `${progress}%` }} />
                </div>

                <span className="preloader-percentage">{String(progress).padStart(2, '0')}%</span>

                <span className="preloader-caption">Casa Gremory</span>
            </div>

            <button type="button" className="preloader-skip" onClick={onComplete}>
                Pular introdução
            </button>
        </div>
    );
}
