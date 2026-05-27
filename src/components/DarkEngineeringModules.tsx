import { motion } from "framer-motion";
import { useState } from "react";
import { engineeringModules } from "../data/content";
import { AnimatedHeading } from "./AnimatedHeading";
import { ChapterLabel } from "./ChapterLabel";

export function DarkEngineeringModules() {
  const [active, setActive] = useState(0);

  return (
    <section id="modules" className="modules-section">
      <div className="modules-bg" aria-hidden="true" />
      <div className="section-shell">
        <ChapterLabel index="04" label="Engineering Modules" tone="dark" />
        <div className="modules-heading">
          <AnimatedHeading
            className="animated-heading--dark"
            overlayText="НЕ ОДНА УСЛУГА — ИНЖЕНЕРНАЯ СИСТЕМА РАБОТ"
          >
            НЕ ОДНА УСЛУГА — ИНЖЕНЕРНАЯ СИСТЕМА РАБОТ
          </AnimatedHeading>
          <p>Профильные строительные направления собраны в управляемую техническую логику.</p>
        </div>

        <div className="module-system">
          {engineeringModules.map((module, index) => (
            <motion.article
              className={`module-panel ${active === index ? "is-active" : ""}`}
              key={module.number}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              tabIndex={0}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ amount: 0.28, once: false }}
              transition={{ duration: 0.7, delay: index * 0.04 }}
            >
              <span>{module.number}</span>
              <div>
                <h3>{module.title}</h3>
                <p>{module.text}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
