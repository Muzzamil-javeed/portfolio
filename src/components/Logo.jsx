'use client';

export default function Logo({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <text
        x="50"
        y="68"
        textAnchor="middle"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="42"
        fontWeight="800"
        fill="#22c55e"
      >
        MJ
      </text>
    </svg>
  );
}
