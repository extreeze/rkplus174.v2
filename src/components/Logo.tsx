export function Logo() {
  return (
    <a className="logo-mark" href="#hero" aria-label="РК-ПЛЮС 174">
      <svg viewBox="0 0 222 56" role="img" aria-labelledby="logoTitle">
        <title id="logoTitle">РК-ПЛЮС 174</title>
        <path d="M4 6H54V50H4V6Z" />
        <path d="M14 18H31C38 18 42 22 42 28C42 34 38 38 31 38H14" />
        <path d="M31 18L43 38" />
        <path d="M64 17V39" />
        <path d="M53 28H75" />
        <text x="87" y="29">РК-ПЛЮС</text>
        <text x="88" y="45" className="logo-index">174 / CHELYABINSK</text>
      </svg>
    </a>
  );
}
