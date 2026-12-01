import { Code2, Download, Layers3, MapPin } from "lucide-react";
import Link from "next/link";
import { MagneticLink } from "@/components/common/MagneticLink";
import { Parallax } from "@/components/common/Parallax";

export function HeroSection() {
  return (
    <section id="about-me" className="hero">
      <div className="hero-copy">
        <p className="eyebrow">Full-stack software engineer</p>
        <h1>Lin Htet <span>Aung.</span></h1>
        <p className="hero-description">
          I build full-stack web applications and ERP tools. I’ve worked on software projects for teams in Myanmar, including ERP and learning platforms, as well as real estate and digital insurance products. <Link className="inline-link" href="/experience" prefetch={false}>See my engineering experience.</Link>
        </p>
        <div className="hero-actions">
          <MagneticLink href="/projects">Explore projects</MagneticLink>
          <a href="/LinHtetAung_Resume.pdf" className="action action-secondary" download>
            <Download size={17} aria-hidden="true" /> Résumé
          </a>
        </div>
        <p className="hero-location"><MapPin size={16} aria-hidden="true" /> Chiang Mai, Thailand</p>
      </div>
      <div className="hero-visual">
        <Parallax className="hero-glow-layer" distance={50} hero>
          <div className="hero-glow" aria-hidden="true" />
        </Parallax>
        <div className="hero-orbit" aria-hidden="true" />
        <Parallax className="portrait-layer" distance={26} hero>
          {/* Serve the transparent LCP image directly from Netlify's CDN. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/portrait/hero-640.webp"
            srcSet="/portrait/hero-384.webp 384w, /portrait/hero-640.webp 640w, /portrait/hero-960.webp 960w"
            sizes="(max-width: 767px) calc(92vw - 31px), (max-width: 1244px) 43vw, 520px"
            width={640}
            height={652}
            alt="Lin Htet Aung in a dark suit and blue tie"
            fetchPriority="high"
            loading="eager"
            decoding="async"
          />
        </Parallax>
        <Parallax className="hero-badge-layer hero-badge-code" distance={-32} hero>
          <span className="hero-badge"><Code2 size={20} aria-hidden="true" /> Frontend</span>
        </Parallax>
        <Parallax className="hero-badge-layer hero-badge-stack" distance={-58} hero>
          <span className="hero-badge"><Layers3 size={20} aria-hidden="true" /> Backend</span>
        </Parallax>
      </div>
    </section>
  );
}
