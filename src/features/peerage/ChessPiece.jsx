export default function ChessPiece({ member, className = '' }) {
    return (
        <span aria-hidden="true" className={`chess-piece ${className}`}>
            {member.symbol}
        </span>
    );
}
