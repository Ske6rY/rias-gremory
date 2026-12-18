import { powers } from './powers.js';

// Estilos
import './AbilitySelector.css';

export default function AbilitySelector({ activePower, onSelect }) {
    return (
        <nav className="ability-selector" aria-label="Habilidades demoníacas">
            {powers.map((power) => {
                const Icon = power.icon;

                const isActive = activePower === power.id;

                return (
                    <button
                        key={power.id}
                        type="button"

                        className={`ability-option ${isActive ? 'active' : ''}`}

                        style={{
                            '--ability-color': power.color,
                            '--ability-rgb': power.rgb,
                        }}

                        onClick={() => onSelect(power.id)}

                        aria-pressed={isActive}
                    >
                        <span className="ability-number">{power.number}</span>

                        <div className="ability-icon">
                            <Icon size={30} strokeWidth={1.4} aria-hidden="true" />
                        </div>

                        <span className="ability-name">{power.name}</span>

                        <div className="ability-indicator" aria-hidden="true" />
                    </button>
                );
            })}
        </nav>
    );
}
