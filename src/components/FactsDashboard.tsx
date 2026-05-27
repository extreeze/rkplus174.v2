import { motion } from "framer-motion";
import { facts } from "../data/content";
import { AnimatedHeading } from "./AnimatedHeading";
import { ChapterLabel } from "./ChapterLabel";

export function FactsDashboard() {
  return (
    <section id="facts" className="facts-section section-grid">
      <div className="section-shell">
        <ChapterLabel index="05" label="Facts Dashboard" />
        <div className="facts-top">
          <AnimatedHeading overlayText="ФАКТЫ ВМЕСТО ГРОМКИХ ОБЕЩАНИЙ">
            ФАКТЫ ВМЕСТО ГРОМКИХ ОБЕЩАНИЙ
          </AnimatedHeading>
          <p>
            Сдержанная фактура проекта: профиль деятельности, региональная база и строительный
            контур без неподтверждённых заявлений.
          </p>
        </div>
        <div className="facts-dashboard">
          <figure className="facts-media" aria-hidden="true">
            <img src="/media/rk-frame-04.jpg" alt="" />
            <figcaption>registered engineering scope / Chelyabinsk</figcaption>
          </figure>
          {facts.map((fact, index) => (
            <motion.article
              className={`fact-cell ${fact.value.length > 6 ? "fact-cell-long" : ""}`}
              key={fact.label}
              initial={{ opacity: 0, clipPath: "inset(18% 0 18% 0)" }}
              whileInView={{ opacity: 1, clipPath: "inset(0% 0 0% 0)" }}
              viewport={{ amount: 0.45, once: true }}
              transition={{ duration: 0.8, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <span>{fact.value}</span>
              <h3>{fact.label}</h3>
              <p>{fact.text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
