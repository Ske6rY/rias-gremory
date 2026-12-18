import { useRef } from 'react';
import { ArrowDown } from 'lucide-react';

// Hooks
import useParallax from './useParallax.js';
import useSectionVisibility from '../../shared/hooks/useSectionVisibility.js';
import useHeroTransition from './useHeroTransition.js';

// Componentes
import MagicCircle from '../../shared/components/MagicCircle.jsx';
import CrimsonParticles from './CrimsonParticles.jsx';
import DynamicLight from './DynamicLight.jsx';

// Imagens
import riasImage from '../../assets/images/rias-hero.webp';

// Estilos
import './Hero.css';

export default function Hero() {
    const heroRef = useRef(null);

    /* ========================================
       ANIMAÇÕES
    ======================================== */

    useParallax(heroRef);

    useHeroTransition(heroRef);
    const isVisible = useSectionVisibility(heroRef);

    return (
        <section className={`hero ${isVisible ? '' : 'is-paused'}`} id="home" ref={heroRef}>
            {/* =================================
                ELEMENTOS DE FUNDO
            ================================= */}

            <div className="hero-glow" />

            <div className="hero-grid" />

            <div className="hero-magic">
                <MagicCircle />
            </div>

            {/* Iluminação interativa */}

            <DynamicLight container={heroRef} />

            {/* Partículas de energia */}

            <CrimsonParticles count={45} />

            {/* =================================
                IDENTIDADE SUPERIOR
            ================================= */}

            <header className="hero-header">
                <span className="hero-logo">
                    Gremory<span>.</span>
                </span>

                <span className="hero-universe">High School DxD</span>
            </header>

            {/* =================================
                CONTEÚDO PRINCIPAL
            ================================= */}

            <div className="hero-content">
                <span className="intro-subtitle">A Princesa Carmesim</span>

                <h1 className="intro-title">
                    Rias
                    <span>Gremory</span>
                </h1>

                <div className="intro-line" />

                <p className="intro-description">Nobreza. Poder. Devoção.</p>

                <p className="hero-description">
                    Herdeira da prestigiada família Gremory. Uma alma carmesim com o poder de
                    destruir e o coração para proteger.
                </p>

                <a href="#about" className="hero-button">
                    Descubra sua história
                    <ArrowDown size={16} />
                </a>
            </div>

            {/* =================================
                PERSONAGEM
            ================================= */}

            {/* Camada de transição de rolagem */}

            <div className="hero-character">
                {/* Camada de entrada cinematográfica */}

                <div className="hero-character-entrance">
                    {/* Aura demoníaca */}

                    <div className="character-aura" aria-hidden="true" />

                    {/* Respiração e flutuação */}

                    <div className="character-idle">
                        {/* Imagem com parallax */}

                        <img src={riasImage} alt="Rias Gremory" fetchPriority="high" />
                    </div>
                </div>
            </div>

            {/* =================================
                INFORMAÇÕES INFERIORES
            ================================= */}

            <footer className="hero-footer">
                <span>01 / A Princesa</span>

                <span>Casa Gremory</span>
            </footer>

            {/* =================================
                TRANSIÇÃO CINEMATOGRÁFICA
            ================================= */}

            <div className="hero-transition" aria-hidden="true" />
        </section>
    );
}
