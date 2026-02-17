import { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "gold";
  className?: string;
}

export default function Badge({
  children,
  variant = "default",
  className = "",
}: BadgeProps) {
  const variants = {
    default: "bg-cream/10 text-cream",
    gold: "bg-gold/20 text-gold",
  };

  return (
    <span
      className={`inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
