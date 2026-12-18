import { useRef, useState } from 'react';

// Componentes
import AbilityLighting from './AbilityLighting.jsx';
import AbilitySelector from './AbilitySelector.jsx';
import AbilityDisplay from './AbilityDisplay.jsx';

// Hooks
import useScrollReveal from '../../shared/hooks/useScrollReveal.js';
import useAbilityTransition from './useAbilityTransition.js';
import useImagePreloader from '../../shared/hooks/useImagePreloader.js';
import useSectionVisibility from '../../shared/hooks/useSectionVisibility.js';

// Dados
import { powers } from './powers.js';

// Estilos
import './Powers.css';

/* ========================================
   IMAGENS PARA PRÉ-CARREGAMENTO
======================================== */

const powerImages = powers.map((power) => power.image);

export default function Powers() {
    const powersRef = useRef(null);

    /* ========================================
       ESTADO DAS HABILIDADES
    ======================================== */

    const [activePower, setActivePower] = useState(powers[0].id);

    const currentPower = powers.find((power) => power.id === activePower) || powers[0];

    /* ========================================
       OTIMIZAÇÃO DE DESEMPENHO
    ======================================== */

    // Pré-carregamento das imagens

    useImagePreloader(powerImages);

    // Controle de visibilidade da seção

    const isVisible = useSectionVisibility(powersRef);

    /* ========================================
       ANIMAÇÕES
    ======================================== */

    // Animações durante a rolagem

    useScrollReveal(powersRef);

    // Transições cinematográficas

    const { transitionTo, isTransitioning } = useAbilityTransition(
        powersRef,
        activePower,
        setActivePower
    );

    /* ========================================
       SELEÇÃO DE HABILIDADES
    ======================================== */

    function handleSelect(powerId) {
        if (powerId === activePower || isTransitioning) return;

        transitionTo(powerId);
    }

    return (
        <section
            className={`powers ${!isVisible ? 'is-paused' : ''}`}

            id="powers"

            ref={powersRef}

            style={{
                '--arsenal-color': currentPower.color,
                '--arsenal-rgb': currentPower.rgb,
            }}
        >
            {/* =================================
                AMBIENTE
            ================================= */}

            <AbilityLighting activePower={activePower} />

            <div className="powers-grid" aria-hidden="true" />

            <span className="powers-background-number" aria-hidden="true">
                03
            </span>

            <div className="powers-container">
                {/* =================================
                    CABEÇALHO
                ================================= */}

                <header className="powers-header">
                    <div className="powers-heading">
                        <span className="powers-eyebrow" data-reveal="up">
                            03 — Arsenal Demoníaco
                        </span>

                        <h2 className="powers-title" data-reveal="blur" data-duration="1.5">
                            Além da
                            <span>Destruição.</span>
                        </h2>
                    </div>

                    <p className="powers-introduction" data-reveal="up" data-delay="0.2">
                        Além de sua herança nobre, Rias possui um arsenal de habilidades
                        sobrenaturais. Conheça os poderes que definem a Princesa Carmesim.
                    </p>
                </header>

                <div className="powers-divider" data-reveal="line" />

                {/* =================================
                    HABILIDADE ATUAL
                ================================= */}

                <div className="powers-display" data-reveal="fade" data-duration="1.5">
                    <AbilityDisplay power={currentPower} />
                </div>

                {/* =================================
                    SELETOR DE HABILIDADES
                ================================= */}

                <div className="powers-navigation" data-reveal="up">
                    <div className="powers-navigation-header">
                        <span>Selecione uma habilidade</span>

                        <span>
                            {currentPower.number} / {String(powers.length).padStart(2, '0')}
                        </span>
                    </div>

                    <AbilitySelector
                        activePower={activePower}
                        onSelect={handleSelect}
                        disabled={isTransitioning}
                    />
                </div>

                {/* =================================
                    RODAPÉ
                ================================= */}

                <footer className="powers-footer" data-reveal="fade">
                    <span>Casa Gremory</span>

                    <span>Classificação demoníaca</span>

                    <span>A Princesa Carmesim</span>
                </footer>
            </div>
        </section>
    );
}
