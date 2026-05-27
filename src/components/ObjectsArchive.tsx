import { motion } from "framer-motion";
import { archiveItems } from "../data/content";
import { AnimatedHeading } from "./AnimatedHeading";
import { ChapterLabel } from "./ChapterLabel";

export function ObjectsArchive() {
  return (
    <section id="archive" className="archive-section">
      <div className="section-shell">
        <ChapterLabel index="06" label="Objects Archive" />
        <div className="archive-heading">
          <AnimatedHeading overlayText="ОБЪЕКТЫ И ЗАДАЧИ">ОБЪЕКТЫ И ЗАДАЧИ</AnimatedHeading>
          <p>
            Раздел подготовлен под реальные фотографии, схемы и краткие описания выполненных работ.
            До наполнения он показывает типовые направления задач.
          </p>
        </div>
        <div className="archive-grid">
          {archiveItems.map((item, index) => (
            <motion.article
              className="archive-sheet"
              key={item.title}
              initial={{ opacity: 0, y: 50, clipPath: "inset(0 0 18% 0)" }}
              whileInView={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
              viewport={{ amount: 0.28, once: false }}
              transition={{ duration: 0.8, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className={`archive-media archive-media-${index + 1}`} aria-hidden="true">
                <img src={item.image} alt="" />
                <i />
                <b />
              </div>
              <div className="archive-body">
                <div>
                  <span>0{index + 1}</span>
                  <h3>{item.title}</h3>
                </div>
                <dl>
                  <div>
                    <dt>Тип</dt>
                    <dd>{item.type}</dd>
                  </div>
                  <div>
                    <dt>Задача</dt>
                    <dd>{item.task}</dd>
                  </div>
                  <div>
                    <dt>Направление</dt>
                    <dd>{item.direction}</dd>
                  </div>
                  <div>
                    <dt>Статус</dt>
                    <dd>{item.status}</dd>
                  </div>
                </dl>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
