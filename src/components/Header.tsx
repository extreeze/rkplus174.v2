import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { navItems } from "../data/content";
import { Logo } from "./Logo";

export function Header() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 20);
  });

  return (
    <motion.header
      className={`site-header ${scrolled ? "site-header-scrolled" : ""}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <Logo />
      <nav aria-label="Основная навигация">
        {navItems.map((item) => (
          <a href={item.href} key={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <a className="header-cta" href="#consultation">
        Консультация
      </a>
    </motion.header>
  );
}
