import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { MouseEvent, ReactNode, useState } from "react";

type MagneticButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
};

export function MagneticButton({ href, children, variant = "primary" }: MagneticButtonProps) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  function handleMove(event: MouseEvent<HTMLAnchorElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    setOffset({ x: x * 0.16, y: y * 0.18 });
  }

  return (
    <motion.a
      href={href}
      className={`magnetic-btn magnetic-btn-${variant}`}
      animate={offset}
      transition={{ type: "spring", stiffness: 160, damping: 18, mass: 0.4 }}
      onMouseMove={handleMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
    >
      <span>{children}</span>
      <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.8} />
    </motion.a>
  );
}
