import { powers } from './powers.js';

import './AbilityLighting.css';

export default function AbilityLighting({ activePower }) {
    return (
        <div className="ability-lighting" aria-hidden="true">
            {powers.map((power) => (
                <div
                    key={power.id}

                    className={`ability-light-layer ${activePower === power.id ? 'active' : ''}`}

                    style={{
                        '--light-color': power.color,
                        '--light-rgb': power.rgb,
                    }}
                >
                    <div className="ability-light-main" />

                    <div className="ability-light-secondary" />

                    <div className="ability-light-floor" />
                </div>
            ))}
        </div>
    );
}
