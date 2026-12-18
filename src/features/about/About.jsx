import { useRef } from 'react';

// Hooks
import useScrollReveal from '../../shared/hooks/useScrollReveal.js';
import useTilt from '../../shared/hooks/useTilt.js';

// Imagens
import riasPortrait from '../../assets/images/rias-portrait.webp';

// Estilos
import './About.css';

export default function About() {
    // Referências

    const aboutRef = useRef(null);
    const portraitRef = useRef(null);

    // Animações

    useScrollReveal(aboutRef);
    useTilt(portraitRef, 6);

    return (
        <section className="about" id="about" ref={aboutRef}>
            {/* Número decorativo */}

            <span className="about-background-number" aria-hidden="true">
                02
            </span>

            {/* Iluminação ambiente */}

            <div className="about-glow" aria-hidden="true" />

            <div className="about-container">
                {/* =================================
                    THE ROYAL PORTRAIT
                ================================= */}

                <div className="about-visual" ref={portraitRef}>
                    <div className="about-frame" data-tilt data-reveal="mask" data-duration="1.8">
                        {/* Retrato da Rias */}

                        <img
                            src={riasPortrait}
                            alt="Retrato nobre de Rias Gremory"
                            className="about-portrait"
                            loading="lazy"
                            decoding="async"
                        />

                        {/* Sombra cinematográfica */}

                        <div className="about-portrait-overlay" aria-hidden="true" />

                        {/* Reflexo dourado */}

                        <div className="about-portrait-shine" aria-hidden="true" />
                    </div>

                    {/* Identificação da pintura */}

                    <div className="about-portrait-caption" data-reveal="up" data-delay="0.3">
                        <span>Casa Gremory</span>

                        <small>O retrato nobre</small>
                    </div>

                    {/* Texto lateral */}

                    <span className="about-vertical-text" data-reveal="fade" data-delay="0.8">
                        A linhagem carmesim
                    </span>
                </div>

                {/* =================================
                    CONTEÚDO NARRATIVO
                ================================= */}

                <div className="about-content">
                    <span className="about-eyebrow" data-reveal="up">
                        02 — A Herdeira
                    </span>

                    <h2
                        className="about-title"
                        data-reveal="blur"
                        data-delay="0.15"
                        data-duration="1.5"
                    >
                        Nascida na
                        <span>Nobreza.</span>
                    </h2>

                    <div className="about-line" data-reveal="line" data-delay="0.25" />

                    {/* História */}

                    <div className="about-description">
                        <p data-reveal="up" data-delay="0.1">
                            Por trás dos cabelos carmesins está o legado de uma das famílias mais
                            prestigiadas do Submundo.
                        </p>

                        <p data-reveal="up" data-delay="0.2">
                            Rias Gremory é a herdeira da família Gremory, uma nobre do Submundo
                            dotada do Poder da Destruição.
                        </p>

                        <p data-reveal="up" data-delay="0.3">
                            Por trás de sua força avassaladora, existe um coração compassivo,
                            dedicado a proteger quem ama.
                        </p>
                    </div>

                    {/* Frase de destaque */}

                    <blockquote className="about-quote" data-reveal="left" data-delay="0.2">
                        O poder é sua herança.
                        <br />A compaixão é sua escolha.
                    </blockquote>

                    {/* =================================
                        INFORMAÇÕES DA PERSONAGEM
                    ================================= */}

                    <div className="about-details">
                        <div className="about-detail" data-reveal="up">
                            <strong>Gremory</strong>

                            <span>Linhagem</span>
                        </div>

                        <div className="about-detail" data-reveal="up" data-delay="0.15">
                            <strong>Destruição</strong>

                            <span>Poder herdado</span>
                        </div>

                        <div className="about-detail" data-reveal="up" data-delay="0.3">
                            <strong>Rei</strong>

                            <span>Peça demoníaca</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
