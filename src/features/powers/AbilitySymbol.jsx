import { useId } from 'react';

export default function AbilitySymbol({ power }) {
    const glowId = useId();

    function renderSymbol() {
        switch (power.symbol) {
            case 'destruction':
                return (
                    <g className="symbol-destruction">
                        <path
                            d="
                                M150 45
                                L255 150
                                L150 255
                                L45 150 Z
                            "
                        />

                        <path
                            d="
                                M150 80
                                L220 150
                                L150 220
                                L80 150 Z
                            "
                        />

                        <circle cx="150" cy="150" r="38" />

                        <path
                            d="
                                M150 120
                                L180 150
                                L150 180
                                L120 150 Z
                            "
                            fill="currentColor"
                            fillOpacity="0.2"
                        />
                    </g>
                );

            case 'magic':
                return (
                    <g className="symbol-magic">
                        <path
                            d="
                                M150 45
                                L241 202
                                L59 202 Z
                            "
                        />

                        <path
                            d="
                                M150 255
                                L59 98
                                L241 98 Z
                            "
                        />

                        <circle cx="150" cy="150" r="65" />

                        <circle cx="150" cy="150" r="32" strokeDasharray="3 6" />
                    </g>
                );

            case 'teleportation':
                return (
                    <g className="symbol-teleportation">
                        {[0, 60, 120].map((angle) => (
                            <ellipse
                                key={angle}
                                cx="150"
                                cy="150"
                                rx="100"
                                ry="38"
                                transform={`rotate(${angle} 150 150)`}
                            />
                        ))}

                        <circle cx="150" cy="150" r="15" fill="currentColor" fillOpacity="0.5" />
                    </g>
                );

            case 'wings':
                return (
                    <g className="symbol-wings">
                        <path
                            d="
                                M150 180
                                Q120 65 50 80
                                L70 130
                                L55 170
                                L100 145
                                L120 195
                                L150 230
                                L180 195
                                L200 145
                                L245 170
                                L230 130
                                L250 80
                                Q180 65 150 180 Z
                            "
                            fill="currentColor"
                            fillOpacity="0.08"
                        />

                        <path
                            d="
                                M150 65
                                L168 100
                                L150 135
                                L132 100 Z
                            "
                        />
                    </g>
                );

            default:
                return null;
        }
    }

    return (
        <div
            className={`ability-symbol symbol-${power.id}`}

            style={{
                '--symbol-color': power.color,
            }}

            aria-hidden="true"
        >
            <svg viewBox="0 0 300 300" fill="none" stroke="currentColor" strokeWidth="1.2">
                <defs>
                    <filter id={glowId} x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur stdDeviation="3" result="blur" />

                        <feMerge>
                            <feMergeNode in="blur" />

                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                {/* Anel externo */}

                <g className="symbol-outer-ring">
                    <circle cx="150" cy="150" r="138" opacity="0.4" />

                    <circle cx="150" cy="150" r="128" strokeDasharray="2 7" />

                    {Array.from({ length: 24 }, (_, index) => (
                        <line
                            key={index}

                            x1="150"
                            y1="12"

                            x2="150"
                            y2={index % 2 === 0 ? '25' : '19'}

                            transform={`rotate(${index * 15} 150 150)`}

                            opacity="0.65"
                        />
                    ))}
                </g>

                {/* Anel interno */}

                <g className="symbol-inner-ring">
                    <circle cx="150" cy="150" r="112" opacity="0.5" />

                    <circle cx="150" cy="150" r="105" strokeDasharray="15 8 2 8" opacity="0.7" />
                </g>

                {/* Símbolo exclusivo */}

                <g className="symbol-core" filter={`url(#${glowId})`}>
                    {renderSymbol()}
                </g>
            </svg>
        </div>
    );
}
