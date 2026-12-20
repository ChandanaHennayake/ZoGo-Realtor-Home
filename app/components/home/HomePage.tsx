"use client";

import { LanguageProvider } from "../../i18n/LanguageProvider";
import { Navbar } from "../Navbar";
import { Hero, TrustStrip } from "./Hero";
import { Journey, Lifecycle } from "./Process";
import { Roles } from "./Roles";
import { Agents, Download, Faq, Features, Footer } from "./Sections";

export function HomePage() {
  return (
    <LanguageProvider>
      <Navbar />
      <main id="main">
        <Hero />
        <TrustStrip />
        <Roles />
        <Journey />
        <Lifecycle />
        <Features />
        <Agents />
        <Faq />
        <Download />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
