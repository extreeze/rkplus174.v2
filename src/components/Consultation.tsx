import { motion } from "framer-motion";
import { Check, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { AnimatedHeading } from "./AnimatedHeading";
import { ChapterLabel } from "./ChapterLabel";

const taskOptions = [
  "Ремонт кровли",
  "Монтаж кровли",
  "Демонтаж",
  "Обследование объекта",
  "Другое",
];

export function Consultation() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <section id="consultation" className="consultation-section">
      <div className="consultation-shell">
        <motion.div
          className="consultation-copy"
          initial={{ opacity: 0, x: -44 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ amount: 0.35, once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <ChapterLabel index="07" label="Engineer Consultation" tone="dark" />
          <AnimatedHeading
            className="animated-heading--dark"
            overlayText="ПОКАЖИТЕ ОБЪЕКТ ИНЖЕНЕРУ — ПОЛУЧИТЕ ПОНЯТНЫЙ ПЛАН ДЕЙСТВИЙ"
          >
            ПОКАЖИТЕ ОБЪЕКТ ИНЖЕНЕРУ — ПОЛУЧИТЕ ПОНЯТНЫЙ ПЛАН ДЕЙСТВИЙ
          </AnimatedHeading>
          <p>
            Опишите задачу, сроки и состояние объекта. Мы подготовим первичную консультацию по
            возможному сценарию работ.
          </p>
          <ul className="consultation-checklist">
            <li>
              <Check size={17} aria-hidden="true" />
              <span>состояние кровли или конструкции</span>
            </li>
            <li>
              <Check size={17} aria-hidden="true" />
              <span>сроки, доступ и ограничения объекта</span>
            </li>
            <li>
              <Check size={17} aria-hidden="true" />
              <span>нужный этап: обследование, демонтаж, монтаж</span>
            </li>
          </ul>
        </motion.div>

        <motion.form
          className="consultation-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 42 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.3, once: true }}
          transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="form-grid">
            <label>
              <span>Имя</span>
              <input type="text" name="name" autoComplete="name" required />
            </label>
            <label>
              <span>Телефон</span>
              <input type="tel" name="phone" autoComplete="tel" required />
            </label>
          </div>
          <label>
            <span>Тип объекта</span>
            <input type="text" name="objectType" required />
          </label>
          <label>
            <span>Что нужно сделать?</span>
            <select name="task" defaultValue="" required>
              <option value="" disabled>
                Выберите направление
              </option>
              {taskOptions.map((option) => (
                <option value={option} key={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>Комментарий</span>
            <textarea name="comment" rows={5} />
          </label>
          <button type="submit" className="submit-btn">
            <span>{sent ? "Заявка подготовлена" : "Отправить заявку"}</span>
            <Send size={18} aria-hidden="true" />
          </button>
        </motion.form>
      </div>
    </section>
  );
}
