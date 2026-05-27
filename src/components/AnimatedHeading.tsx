import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { CSSProperties, useRef } from "react";

type AnimatedHeadingProps = {
  children: React.ReactNode;
  overlayText?: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
};

export function AnimatedHeading({
  children,
  overlayText,
  as: Tag = "h2",
  className = "",
}: AnimatedHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 86%", "end 42%"],
  });
  const fillSize = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <Tag className={`animated-heading ${className}`.trim()} ref={ref}>
      <motion.span
        className="animated-heading__base"
        style={{ "--heading-fill-size": shouldReduceMotion ? "100%" : fillSize } as CSSProperties}
      >
        {children}
      </motion.span>
      {overlayText ? (
        <span className="animated-heading__overlay" aria-hidden="true">
          {overlayText}
        </span>
      ) : null}
    </Tag>
  );
}
