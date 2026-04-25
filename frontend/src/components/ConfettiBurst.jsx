const colors = ["#f5528d", "#ffabc7", "#ffcddd", "#ffd7e6", "#ffffff"];

const pieces = Array.from({ length: 26 }, (_, index) => ({
  id: index,
  left: `${Math.random() * 100}%`,
  delay: `${Math.random() * 0.5}s`,
  duration: `${2.3 + Math.random() * 1.9}s`,
  drift: `${Math.round((Math.random() - 0.5) * 180)}px`,
  color: colors[index % colors.length],
}));

function ConfettiBurst({ active }) {
  if (!active) {
    return null;
  }

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {pieces.map((piece) => (
        <span
          key={piece.id}
          className="confetti-piece"
          style={{
            left: piece.left,
            animationDelay: piece.delay,
            animationDuration: piece.duration,
            backgroundColor: piece.color,
            "--drift": piece.drift,
          }}
        />
      ))}
    </div>
  );
}

export default ConfettiBurst;

