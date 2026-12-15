"use client";

import React, { useRef, useState, useCallback, ReactNode } from "react";

interface MagneticWrapperProps {
  children: ReactNode;
  strength?: number; // 0.1 to 0.5 recommended
  className?: string;
  style?: React.CSSProperties;
}

export const MagneticWrapper: React.FC<MagneticWrapperProps> = ({
  children,
  strength = 0.25,
  className = "",
  style = {},
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const node = ref.current;
      if (!node) return;

      const rect = node.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = (e.clientX - centerX) * strength;
      const deltaY = (e.clientY - centerY) * strength;

      setPosition({ x: deltaX, y: deltaY });
    },
    [strength],
  );

  const handleMouseLeave = useCallback(() => {
    setPosition({ x: 0, y: 0 });
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        ...style,
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
        zIndex: position.x === 0 && position.y === 0 ? 0 : 1,
        transition:
          position.x === 0 && position.y === 0
            ? "transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)"
            : "transform 0.1s ease-out",
        willChange: "transform",
      }}
    >
      {children}
    </div>
  );
};
