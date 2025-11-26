import React, { useEffect, useState } from 'react';

const CursorHalo = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const handleMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('pointermove', handleMove);
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 hidden sm:block"
      aria-hidden="true"
    >
      <div
        className="absolute h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-emerald-400/40 via-cyan-400/35 to-sky-500/40 blur-3xl mix-blend-screen transition-transform duration-150"
        style={{
          left: pos.x,
          top: pos.y,
        }}
      />
    </div>
  );
};

export default CursorHalo;
