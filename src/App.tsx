import { useEffect, useState } from "react";
import type { DialogKind } from "./content";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Approach from "./components/Approach";
import Methodology from "./components/Methodology";
import Clients from "./components/Clients";
import Firm from "./components/Firm";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Independence from "./components/Independence";
import Night from "./components/Night";
import Verify from "./components/Verify";
import Receive from "./components/Receive";
import Engage from "./components/Engage";
import DetailDialog from "./components/DetailDialog";
export default function App() {
  const [dialog, setDialog] = useState<DialogKind | null>(null);
  useEffect(() => {
    // The initial hash can resolve before React has mounted the section.
    const hash = window.location.hash.slice(1);
    if (!hash) return;
    // Two frames: the scroll-driven sections take their full height on mount.
    requestAnimationFrame(() =>
      requestAnimationFrame(() =>
        document.getElementById(hash)?.scrollIntoView({ behavior: "instant" }),
      ),
    );
  }, []);
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div id="top" />
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Approach />
        <Night />
        <Independence />
        <Clients />
        <Verify />
        <Methodology openDialog={setDialog} />
        <Receive />
        <Engage />
        <Firm />
        <Contact openDialog={setDialog} />
      </main>
      <Footer openDialog={setDialog} />
      <DetailDialog
        kind={dialog}
        onClose={() => setDialog(null)}
      />
    </>
  );
}
