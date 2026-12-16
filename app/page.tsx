import "@/app/portfolio.css";

import type { Metadata } from "next";

import About from "@/components/portfolio/About";
import Experience from "@/components/portfolio/Experience";
import Footer from "@/components/portfolio/Footer";
import Header from "@/components/portfolio/Header";
import Hero from "@/components/portfolio/Hero";
import SelectedWork from "@/components/portfolio/SelectedWork";
import Skills from "@/components/portfolio/Skills";
import { site } from "@/constants/site";

const description =
  "Senior software engineer building high-performance web products with TypeScript, Next.js, Node.js, and Python.";

export const metadata: Metadata = {
  title: "Muhammad Ahmad · Senior Software Engineer",
  description,
  openGraph: {
    title: "Muhammad Ahmad · Senior Software Engineer",
    description,
    url: site.url,
    siteName: site.name,
    type: "profile",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  email: site.email,
  telephone: site.phone,
  url: site.url,
  sameAs: [site.github, site.linkedin],
  homeLocation: {
    "@type": "Place",
    name: site.location,
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University of Central Punjab",
  },
};

export default function Page() {
  return (
    <div className="portfolio" id="top">
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <Header />
      <main id="content" tabIndex={-1}>
        <Hero />
        <SelectedWork />
        <Experience />
        <About />
        <Skills />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
