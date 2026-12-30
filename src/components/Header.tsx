import { useEffect, useState } from "react";
import { header } from "../extended";
import { Brand } from "./UI";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="shell header-inner">
        <Brand />
        <nav aria-label="Header navigation" className="header-nav">
          <a href="#contact" className="header-link">
            {header.contact}
          </a>
          <a href={header.signInUrl} className="header-link">
            {header.signIn}
          </a>
        </nav>
      </div>
    </header>
  );
}
