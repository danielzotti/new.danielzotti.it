import React, { ReactNode } from "react";

interface GradientTextProps {
  children: ReactNode;
  gradient?: "hero" | "stage" | "code";
  className?: string;
  as?: "span" | "h1" | "h2" | "h3" | "p";
  style?: React.CSSProperties;
}

export const GradientText: React.FC<GradientTextProps> = ({
  children,
  gradient = "hero",
  className = "",
  as: Component = "span",
  style = {},
}) => {
  const gradientClass =
    gradient === "stage"
      ? "gradient-text-stage"
      : gradient === "code"
      ? "gradient-text-code"
      : "gradient-text";

  return (
    <Component className={`${gradientClass} ${className}`} style={style}>
      {children}
    </Component>
  );
};
