interface Qube3DProps {
  size?: number;
  className?: string;
  accent?: 'blue' | 'teal' | 'violet' | 'amber';
}

const ACCENT_MAP: Record<NonNullable<Qube3DProps['accent']>, { bg: string; border: string }> = {
  blue: {
    bg: 'linear-gradient(135deg, rgba(57, 137, 218, 0.36), rgba(99, 102, 241, 0.22))',
    border: 'rgba(96, 165, 250, 0.65)'
  },
  teal: {
    bg: 'linear-gradient(135deg, rgba(25, 165, 138, 0.38), rgba(6, 182, 212, 0.22))',
    border: 'rgba(79, 209, 181, 0.65)'
  },
  violet: {
    bg: 'linear-gradient(135deg, rgba(139, 92, 246, 0.38), rgba(236, 72, 153, 0.20))',
    border: 'rgba(196, 181, 253, 0.65)'
  },
  amber: {
    bg: 'linear-gradient(135deg, rgba(245, 158, 11, 0.34), rgba(244, 63, 94, 0.20))',
    border: 'rgba(253, 211, 77, 0.65)'
  }
};

export function Qube3D({ size = 58, className = '', accent = 'blue' }: Qube3DProps) {
  const half = size / 2;
  const palette = ACCENT_MAP[accent];

  const faces = [
    `rotateY(0deg) translateZ(${half}px)`,
    `rotateY(180deg) translateZ(${half}px)`,
    `rotateY(90deg) translateZ(${half}px)`,
    `rotateY(-90deg) translateZ(${half}px)`,
    `rotateX(90deg) translateZ(${half}px)`,
    `rotateX(-90deg) translateZ(${half}px)`
  ];

  return (
    <div
      aria-hidden="true"
      className={`qn-perspective pointer-events-none select-none ${className}`}
      style={{ width: size, height: size }}
    >
      <div className="qn-cube-3d w-full h-full">
        {faces.map((transform, idx) => (
          <div
            key={idx}
            className="qn-cube-face"
            style={{
              transform,
              background: palette.bg,
              borderColor: palette.border
            }}
          />
        ))}
      </div>
    </div>
  );
}
