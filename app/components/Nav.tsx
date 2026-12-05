"use client";
import { useEffect, useState } from "react";

export default function Nav() {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`nav${solid ? " nav--solid" : ""}`}>
      <a className="nav__mark" href="#top">Onai Oviedo</a>
      <nav aria-label="Main">
        <a href="#book">Book</a>
        <a href="#digitals">Digitals</a>
        <a href="#stats">Stats</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}
