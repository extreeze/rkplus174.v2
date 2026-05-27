import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { manifestoCards } from "../data/content";
import { AnimatedHeading } from "./AnimatedHeading";
import { ChapterLabel } from "./ChapterLabel";

const manifestoFrames = [
  {
    src: "/media/rk-frame-01.jpg",
    label: "roof contour / inspection",
  },
  {
    src: "/media/rk-frame-02.jpg",
    label: "load sequence / planning",
  },
  {
    src: "/media/rk-frame-03.jpg",
    label: "resource control / execution",
  },
];

export function StickyManifesto() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["8%", "100%"]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const next = Math.min(manifestoCards.length - 1, Math.max(0, Math.floor(latest * manifestoCards.length)));
    setActive(next);
  });

  return (
    <section id="approach" className="manifesto-section section-grid" ref={ref}>
      <div className="manifesto-inner">
        <aside className="manifesto-sticky">
          <ChapterLabel index="02" label="Engineering System" />
          <AnimatedHeading overlayText="НЕ РАЗРОЗНЕННЫЕ РАБОТЫ — ИНЖЕНЕРНАЯ СИСТЕМА">
            НЕ РАЗРОЗНЕННЫЕ РАБОТЫ — ИНЖЕНЕРНАЯ СИСТЕМА
          </AnimatedHeading>
          <p>
            Мы собираем объект в понятный цикл: обследование, проектирование, демонтаж, монтаж,
            гарантия и сопровождение.
          </p>
          <div className="manifesto-media-stack" aria-hidden="true">
            {manifestoFrames.map((frame, index) => (
              <motion.figure
                className={`manifesto-media-frame ${active % manifestoFrames.length === index ? "is-active" : ""}`}
                key={frame.src}
                animate={{
                  y: active % manifestoFrames.length === index ? 0 : 18 + index * 8,
                  opacity: active % manifestoFrames.length === index ? 1 : 0.46,
                }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <img src={frame.src} alt="" />
                <figcaption>{frame.label}</figcaption>
              </motion.figure>
            ))}
            <div className="manifesto-schematic">
              <motion.span style={{ height: lineHeight }} />
              <i />
              <i />
              <i />
              <i />
            </div>
          </div>
        </aside>

        <div className="manifesto-cards">
          {manifestoCards.map((card, index) => (
            <motion.article
              className={`manifesto-card ${active === index ? "is-active" : ""}`}
              key={card.number}
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ amount: 0.45, once: false }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="manifesto-card-media" aria-hidden="true">
                <img src={`/media/rk-frame-0${(index % 4) + 1}.jpg`} alt="" />
              </div>
              <div className="manifesto-card-copy">
                <span>{card.number}</span>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
