import { MouseEvent, ReactNode, useState } from 'react';

interface Tilt3DProps {
  children: ReactNode;
  className?: string;
  maxTiltDeg?: number;
  glare?: boolean;
  idleAnimation?: boolean;
}

export function Tilt3D({
  children,
  className = '',
  maxTiltDeg = 7,
  glare = true,
  idleAnimation = false
}: Tilt3DProps) {
  const [hovered, setHovered] = useState(false);
  const [transform, setTransform] = useState('rotateX(0deg) rotateY(0deg) translateZ(0px)');
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;

    const rotateY = (relX - 0.5) * (maxTiltDeg * 2);
    const rotateX = (0.5 - relY) * (maxTiltDeg * 2);

    setHovered(true);
    setTransform(`rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(10px)`);
    if (glare) {
      setGlarePos({
        x: Math.round(relX * 100),
        y: Math.round(relY * 100),
        opacity: 1
      });
    }
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTransform('rotateX(0deg) rotateY(0deg) translateZ(0px)');
    if (glare) {
      setGlarePos((prev) => ({ ...prev, opacity: 0 }));
    }
  };

  return (
    <div
      className={`qn-perspective ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className={`qn-preserve-3d relative transition-transform duration-300 ease-out will-change-transform ${
          idleAnimation && !hovered ? 'qn-hero-3d-idle' : ''
        }`}
        style={hovered || !idleAnimation ? { transform } : undefined}
      >
        {children}
        {glare && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
            style={{
              opacity: glarePos.opacity * 0.28,
              background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,0.9), transparent 55%)`
            }}
          />
        )}
      </div>
    </div>
  );
}
