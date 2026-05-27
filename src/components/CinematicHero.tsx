import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { processStrip } from "../data/content";
import { AnimatedHeading } from "./AnimatedHeading";

const heroLines = ["ИНЖЕНЕРНАЯ", "ЗАЩИТА ЗДАНИЙ", "НА ДЕСЯТИЛЕТИЯ"];
const mobileHeroLines = ["ИНЖЕНЕРНАЯ", "ЗАЩИТА", "ЗДАНИЙ", "НА ДЕСЯТИЛЕТИЯ"];
const heroProof = [
  { value: "43.91", label: "кровельные работы" },
  { value: "2024", label: "регистрация" },
  { value: "Челябинск", label: "региональная база" },
];

export function CinematicHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const mediaY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const frameClip = useTransform(scrollYProgress, [0, 0.85], ["inset(0% 0% 0% 0%)", "inset(0% 0% 0% 0%)"]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -72]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  return (
    <section id="hero" className="hero-section" ref={ref}>
      <motion.div className="hero-media" style={{ scale: mediaScale, y: mediaY, clipPath: frameClip }}>
        <video autoPlay muted playsInline preload="metadata" aria-hidden="true">
          <source src="/media/hero_rk174_v2.mp4" type="video/mp4" />
        </video>
        <div className="industrial-scene" aria-hidden="true">
          <div className="industrial-haze" />
          <div className="roof-plane roof-plane-a" />
          <div className="roof-plane roof-plane-b" />
          <div className="roof-plane roof-plane-c" />
          <div className="steel-truss steel-truss-a" />
          <div className="steel-truss steel-truss-b" />
        </div>
        <svg className="hero-wireframe" viewBox="0 0 1400 900" aria-hidden="true">
          <path d="M70 660L520 410L1060 520L1330 400" />
          <path d="M180 760L600 520L1140 632" />
          <path d="M220 650V560M420 540V446M720 512V420M1040 584V486M1240 440V348" />
          <path d="M870 210H1220M870 210V275M1220 210V275" />
          <path d="M110 226H430M110 226V278M430 226V278" />
          <circle cx="520" cy="410" r="7" />
          <circle cx="1060" cy="520" r="7" />
        </svg>
      </motion.div>

      <div className="hero-overlay" />
      <div className="hero-noise" aria-hidden="true" />

      <motion.div className="hero-content" style={{ y: contentY, opacity: contentOpacity }}>
        <motion.p
          className="hero-eyebrow"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
        >
          КРОВЕЛЬНЫЕ И СТРОИТЕЛЬНО-МОНТАЖНЫЕ РЕШЕНИЯ · ЧЕЛЯБИНСК
        </motion.p>
        <AnimatedHeading
          as="h1"
          className="hero-title hero-title-desktop animated-heading--dark animated-heading--hero"
          overlayText={heroLines.join(" ")}
        >
          {heroLines.map((line) => (
            <span className="title-mask" key={line}>
              <span>{line}</span>
            </span>
          ))}
        </AnimatedHeading>
        <AnimatedHeading
          as="h1"
          className="hero-title hero-title-mobile animated-heading--dark animated-heading--hero"
          overlayText={mobileHeroLines.join(" ")}
        >
          {mobileHeroLines.map((line) => (
            <span className="title-mask" key={line}>
              <span>{line}</span>
            </span>
          ))}
        </AnimatedHeading>
        <motion.div
          className="hero-copy-row"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.05 }}
        >
          <p>
            Кровельные, демонтажные и строительно-монтажные решения для объектов, где важны сроки,
            безопасность и ресурс конструкции.
          </p>
          <a className="hero-minimal-cta" href="#consultation">
            консультация инженера
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </motion.div>
        <motion.div
          className="hero-proof-row"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 1.18 }}
          aria-label="Ключевые факты"
        >
          {heroProof.map((item) => (
            <span key={item.value}>
              <strong>{item.value}</strong>
              <small>{item.label}</small>
            </span>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        className="hero-meta hero-meta-left"
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 1.2 }}
      >
        <span>ниже подход</span>
        <ArrowDown size={15} aria-hidden="true" />
      </motion.div>
      <motion.div
        className="hero-meta hero-meta-right"
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 1.28 }}
      >
        <i />
        <span>43.91 / Челябинская область</span>
      </motion.div>

      <motion.div
        className="hero-bottom"
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 1.25 }}
      >
        <div className="process-strip" aria-label="Основной процесс">
          {processStrip.map((item, index) => (
            <span key={item}>
              {item}
              {index < processStrip.length - 1 && <b>→</b>}
            </span>
          ))}
        </div>
        <a className="scroll-cue" href="#approach" aria-label="Прокрутить к разделу подхода">
          <ArrowUpRight size={14} aria-hidden="true" />
          <span>chapter 02</span>
          <motion.i animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
            <ArrowDown size={14} aria-hidden="true" />
          </motion.i>
        </a>
      </motion.div>
    </section>
  );
}
