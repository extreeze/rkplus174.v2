import { processStrip } from "../data/content";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <Logo />
        <p>ИНЖЕНЕРНАЯ ЗАЩИТА ЗДАНИЙ НА ДЕСЯТИЛЕТИЯ</p>
      </div>
      <div className="footer-process">
        {processStrip.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
      <div className="footer-meta">
        <span>Челябинск / Челябинская область</span>
        <span>OKVED 43.91</span>
        <span>Регистрация 2024</span>
      </div>
    </footer>
  );
}
