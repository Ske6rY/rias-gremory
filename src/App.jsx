/**
 * Rias Gremory — A Princesa Carmesim
 * Criado por ecrYyt, com assistência de desenvolvimento do ChatGPT.
 * Projeto de fã não oficial.
 */
import { useRef, useState, useCallback } from 'react';

import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

// Hooks
import useSmoothScroll from './shared/hooks/useSmoothScroll.js';
import useImagePreloader from './shared/hooks/useImagePreloader.js';
import heroImage from './assets/images/rias-hero.webp';

// Componentes
import Cursor from './shared/components/Cursor.jsx';
import Preloader from './shared/components/Preloader.jsx';

// Seções
import Hero from './features/hero/Hero.jsx';
import About from './features/about/About.jsx';
import Powers from './features/powers/Powers.jsx';
import Peerage from './features/peerage/Peerage.jsx';
import Gallery from './features/gallery/Gallery.jsx';
import SiteNavigation from './shared/layout/SiteNavigation.jsx';
import SiteFooter from './shared/layout/SiteFooter.jsx';

// Estilos
import './App.css';

gsap.registerPlugin(useGSAP);
const introImages = [heroImage];

export default function App() {
    const container = useRef(null);

    const [loading, setLoading] = useState(true);

    /* ========================================
       ROLAGEM SUAVE
    ======================================== */

    useSmoothScroll(!loading);
    useImagePreloader(introImages);

    /* ========================================
       PRELOADER
    ======================================== */

    const handleLoadingComplete = useCallback(() => {
        setLoading(false);
    }, []);

    /* ========================================
       ANIMAÇÕES DE ENTRADA
    ======================================== */

    useGSAP(
        () => {
            if (loading) return;

            const mm = gsap.matchMedia();

            mm.add('(prefers-reduced-motion: no-preference)', () => {
                const timeline = gsap.timeline({
                    defaults: {
                        ease: 'power3.out',
                    },
                });

                timeline

                    // Subtítulo

                    .from('.intro-subtitle', {
                        opacity: 0,
                        y: 30,
                        duration: 1,
                    })

                    // Nome da personagem

                    .from(
                        '.intro-title',
                        {
                            opacity: 0,
                            y: 60,
                            filter: 'blur(12px)',
                            duration: 1.5,
                        },
                        '-=0.6'
                    )

                    // Linha decorativa

                    .from(
                        '.intro-line',
                        {
                            scaleX: 0,
                            duration: 1.2,
                        },
                        '-=0.8'
                    )

                    // Frase de apresentação

                    .from(
                        '.intro-description',
                        {
                            opacity: 0,
                            y: 20,
                            duration: 1,
                        },
                        '-=0.6'
                    )

                    /* =================================
                       ENTRADA DA PERSONAGEM

                       Camada independente para evitar
                       conflitos com o ScrollTrigger.
                    ================================= */

                    .fromTo(
                        '.hero-character-entrance',
                        {
                            opacity: 0,
                            x: 100,
                        },
                        {
                            opacity: 1,
                            x: 0,
                            duration: 1.8,

                            clearProps: 'opacity,transform',
                        },
                        '-=1.2'
                    )

                    // Descrição da personagem

                    .from(
                        '.hero-description',
                        {
                            opacity: 0,
                            y: 20,
                            duration: 0.8,
                        },
                        '-=0.8'
                    )

                    // Botão de exploração

                    .from(
                        '.hero-button',
                        {
                            opacity: 0,
                            y: 20,
                            duration: 0.8,
                        },
                        '-=0.5'
                    )

                    // Cabeçalho e rodapé

                    .from(
                        '.hero-header, .hero-footer',
                        {
                            opacity: 0,
                            duration: 1,
                        },
                        '-=0.5'
                    );
            });

            return () => mm.revert();
        },
        {
            scope: container,

            dependencies: [loading],

            revertOnUpdate: true,
        }
    );

    return (
        <main className="app" ref={container}>
            {/* =================================
                CURSOR PERSONALIZADO
            ================================= */}

            {!loading && <Cursor />}

            {/* =================================
                TELA DE CARREGAMENTO
            ================================= */}

            {loading && <Preloader onComplete={handleLoadingComplete} />}

            {/* =================================
                CONTEÚDO PRINCIPAL
            ================================= */}

            {!loading && (
                <>
                    {/* 01 — The Crimson Princess */}

                    <Hero />

                    {/* 02 — The Heiress */}

                    <About />

                    {/* 03 — Demonic Arsenal */}

                    <Powers />
                    <Peerage />
                    <Gallery />
                    <SiteFooter />
                    <SiteNavigation />
                </>
            )}
        </main>
    );
}
