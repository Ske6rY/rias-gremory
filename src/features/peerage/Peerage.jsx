import { useRef, useState } from 'react';
import useScrollReveal from '../../shared/hooks/useScrollReveal.js';
import { peerage } from './peerage.js';
import PeerageCard from './PeerageCard.jsx';
import PeerageDisplay from './PeerageDisplay.jsx';
import './Peerage.css';

export default function Peerage() {
    const peerageRef = useRef(null);
    const [selected, setSelected] = useState(peerage[0].id);
    const member = peerage.find((item) => item.id === selected) || peerage[0];
    useScrollReveal(peerageRef);
    return (
        <section className="peerage" id="peerage" ref={peerageRef}>
            <div className="peerage-glow" aria-hidden="true" />
            <div className="peerage-chessboard" aria-hidden="true" />
            <div className="peerage-container">
                <div className="peerage-crest" data-reveal="scale" aria-hidden="true">
                    <div className="peerage-crest-line" />
                    <div className="peerage-crest-symbol">
                        <span>♚</span>
                    </div>
                    <div className="peerage-crest-line" />
                </div>
                <header className="peerage-header">
                    <span className="peerage-eyebrow" data-reveal="up">
                        04 — O grupo Gremory
                    </span>
                    <h2 className="peerage-title" data-reveal="blur">
                        Laços de sangue.<span>Unidos pela lealdade.</span>
                    </h2>
                    <p className="peerage-description" data-reveal="up">
                        Conheça os companheiros da Princesa Carmesim e as peças demoníacas que
                        representam seus papéis.
                    </p>
                </header>
                <div className="peerage-divider" data-reveal="line" />
                <div className="peerage-members-header">
                    <span>Selecione um integrante</span>
                    <span>{peerage.length} integrantes</span>
                </div>
                <div className="peerage-members">
                    {peerage.map((item, index) => (
                        <PeerageCard
                            key={item.id}
                            member={item}
                            index={index}
                            selected={selected === item.id}
                            onSelect={setSelected}
                        />
                    ))}
                </div>
                <div data-reveal="fade" className="peerage-profile-wrap">
                    <PeerageDisplay member={member} />
                </div>
            </div>
        </section>
    );
}
