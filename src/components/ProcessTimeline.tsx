import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { processSteps } from "../data/content";
import { AnimatedHeading } from "./AnimatedHeading";
import { ChapterLabel } from "./ChapterLabel";

const processFrames = [
  "/media/rk-frame-01.jpg",
  "/media/rk-frame-02.jpg",
  "/media/rk-frame-03.jpg",
  "/media/rk-frame-04.jpg",
  "/media/rk-frame-02.jpg",
];

export function ProcessTimeline() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });
  const lineScale = useTransform(scrollYProgress, [0.05, 0.95], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const next = Math.min(processSteps.length - 1, Math.max(0, Math.floor(latest * processSteps.length)));
    setActive(next);
  });

  return (
    <section id="process" className="timeline-section" ref={ref}>
      <div className="section-shell">
        <div className="process-chapter-grid">
          <aside className="process-sticky">
            <ChapterLabel index="03" label="Process Chapter" />
            <AnimatedHeading overlayText="ОДИН ЦИКЛ. ОДИН ОТВЕТСТВЕННЫЙ ПОДХОД.">
              ОДИН ЦИКЛ. ОДИН ОТВЕТСТВЕННЫЙ ПОДХОД.
            </AnimatedHeading>
            <p>От первичного осмотра до сопровождения после завершения работ.</p>
            <figure className="process-film">
              <img src={processFrames[active]} alt="" />
              <figcaption>
                <span>{processSteps[active].number} / 05</span>
                <b>{processSteps[active].title}</b>
              </figcaption>
            </figure>
            <div className="process-progress" aria-hidden="true">
              <motion.span style={{ scaleY: lineScale }} />
            </div>
          </aside>

          <div className="process-scenes" aria-label="Процесс работ">
            {processSteps.map((step, index) => (
              <motion.article
                className={`process-scene ${active === index ? "is-active" : ""}`}
                key={step.number}
                initial={{ opacity: 0.28, y: 68 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ amount: 0.5, once: false }}
                transition={{ duration: 0.75, delay: index * 0.03, ease: [0.22, 1, 0.36, 1] }}
              >
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
