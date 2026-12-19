import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import styled from "styled-components";
import {
  FiArrowRight,
  FiAward,
  FiCheckCircle,
  FiCompass,
  FiHeart,
  FiLayers,
  FiMessageCircle,
  FiShield,
  FiStar,
  FiTarget,
  FiTruck,
} from "react-icons/fi";
import { Button } from "./styles/Button";

const STATS = [
  { value: "50K+", label: "Happy Customers" },
  { value: "3", label: "Signature Departments" },
  { value: "4.9/5", label: "Average Rating" },
  { value: "30 Days", label: "Easy Returns" },
];

const VALUES = [
  {
    icon: <FiLayers />,
    title: "Curated, Never Cluttered",
    desc: "We skip endless random listings and hand-select only standout pieces across Beauty, Accessories, and Clothes.",
    tone: "sky",
  },
  {
    icon: <FiShield />,
    title: "Quality You Can Trust",
    desc: "Every item goes through strict quality and authenticity checks before it ever reaches your doorstep.",
    tone: "emerald",
  },
  {
    icon: <FiTruck />,
    title: "Fast & Safe Delivery",
    desc: "Reliable pan-India shipping with careful packaging and clear tracking from our hub to your home.",
    tone: "amber",
  },
  {
    icon: <FiHeart />,
    title: "Customer-First Care",
    desc: "Real humans, fast replies, honest pricing, and hassle-free replacements whenever you need help.",
    tone: "rose",
  },
];

const PILLARS = [
  {
    tag: "Department 01",
    title: "Beauty",
    desc: "Everyday skincare, luxury fragrances, and confidence-boosting essentials chosen for modern routines.",
    to: "/products?category=Beauty",
    bg: "linear-gradient(135deg, #FFF1F2 0%, #FFE4E6 100%)",
    border: "#FECDD3",
    accent: "#E11D48",
  },
  {
    tag: "Department 02",
    title: "Accessories",
    desc: "Timeless watches, sleek sunglasses, bags, and statement jewellery that elevate every single look.",
    to: "/products?category=Accessories",
    bg: "linear-gradient(135deg, #F0F9FF 0%, #E0F2FE 100%)",
    border: "#BAE6FD",
    accent: "#0284C7",
  },
  {
    tag: "Department 03",
    title: "Clothes",
    desc: "Clean silhouettes, comfortable fabrics, and versatile styles built for workdays, weekends, and beyond.",
    to: "/products?category=Clothes",
    bg: "linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 100%)",
    border: "#A7F3D0",
    accent: "#059669",
  },
];

const JOURNEY = [
  {
    step: "01",
    year: "The Spark",
    text: "Started in Rajkot with a simple idea: make online shopping calmer, smarter, and genuinely trustworthy.",
  },
  {
    step: "02",
    year: "Focused Curation",
    text: "Narrowed our catalog to Beauty, Accessories & Clothes so every product meets a clear style standard.",
  },
  {
    step: "03",
    year: "Seamless Experience",
    text: "Built a fast, mobile-first store with transparent pricing, secure checkout, and easy returns.",
  },
  {
    step: "04",
    year: "Growing Together",
    text: "Serving thousands of shoppers every month with fresh seasonal picks and responsive support.",
  },
];

const About = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <Wrapper>
      {/* Hero Banner */}
      <section className="about-hero">
        <div className="glow g-left" aria-hidden="true" />
        <div className="glow g-right" aria-hidden="true" />

        <div className="container hero-inner">
          <span className="intro-data">About KV Shops</span>
          <h1>
            Curating Style, Beauty &amp; Confidence —{" "}
            <span className="grad">Effortlessly.</span>
          </h1>
          <p className="hero-lead">
            KV Shops is a modern lifestyle storefront built around three
            focused departments: <strong>Beauty</strong>,{" "}
            <strong>Accessories</strong>, and <strong>Clothes</strong>. No
            endless clutter, no guesswork — just well-chosen essentials delivered
            with care.
          </p>

          <div className="hero-actions">
            <NavLink to="/products">
              <Button>
                Explore Collections <FiArrowRight />
              </Button>
            </NavLink>
            <NavLink to="/contact">
              <Button $variant="outline">
                <FiMessageCircle /> Talk to Our Team
              </Button>
            </NavLink>
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {STATS.map((item) => (
              <div className="stat-card" key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story + Mission/Vision */}
      <section className="story-section">
        <div className="container story-grid">
          <div className="story-copy">
            <span className="intro-data">Our Story</span>
            <h2 className="common-heading">
              Less Noise. Better Choices. Smarter Shopping.
            </h2>
            <p>
              Most online marketplaces overwhelm you with thousands of unrelated
              listings. We built KV Shops to feel like a calm, well-curated
              boutique — fast to browse, honest in pricing, and focused on the
              things that help you look and feel your best every day.
            </p>
            <p>
              From Rajkot to doorsteps everywhere, our team handpicks standout
              items in Beauty, Accessories, and Clothes so every order feels
              thoughtful from first click to unboxing.
            </p>

            <ul className="story-checks">
              <li>
                <FiCheckCircle /> 100% genuine, quality-checked collections
              </li>
              <li>
                <FiCheckCircle /> Transparent pricing with zero hidden fees
              </li>
              <li>
                <FiCheckCircle /> Responsive support &amp; 30-day easy returns
              </li>
            </ul>
          </div>

          <div className="mv-stack">
            <div className="mv-card navy">
              <div className="mv-icon">
                <FiTarget />
              </div>
              <h3>Our Mission</h3>
              <p>
                To make modern style, everyday beauty, and timeless accessories
                accessible through a fast, transparent, and joyful shopping
                experience on every device.
              </p>
            </div>

            <div className="mv-card light">
              <div className="mv-icon sky">
                <FiCompass />
              </div>
              <h3>Our Vision</h3>
              <p>
                To become India’s most trusted curated lifestyle destination —
                known for quality over quantity, effortless design, and genuine
                customer happiness.
              </p>
            </div>

            <div className="trust-strip">
              <div className="stars">
                <FiStar />
                <FiStar />
                <FiStar />
                <FiStar />
                <FiStar />
              </div>
              <span>
                <FiAward /> Loved by shoppers for quality &amp; fast delivery
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="values-section">
        <div className="container">
          <div className="center-head">
            <span className="intro-data">What We Stand For</span>
            <h2 className="common-heading">Built on Real Principles</h2>
            <p>Every decision at KV Shops comes back to these four promises.</p>
          </div>

          <div className="values-grid">
            {VALUES.map((val) => (
              <div className="value-card" key={val.title}>
                <div className={`v-icon ${val.tone}`}>{val.icon}</div>
                <h3>{val.title}</h3>
                <p>{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3 Signature Pillars */}
      <section className="pillars-section">
        <div className="container">
          <div className="center-head">
            <span className="intro-data">Our Focus</span>
            <h2 className="common-heading">Three Departments We Do Best</h2>
            <p>
              Instead of selling everything, we focus deeply on what defines
              everyday style.
            </p>
          </div>

          <div className="pillars-grid">
            {PILLARS.map((p) => (
              <PillarCard
                key={p.title}
                to={p.to}
                $bg={p.bg}
                $border={p.border}
                $accent={p.accent}
              >
                <span className="p-tag">{p.tag}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <span className="p-link">
                  Browse {p.title} <FiArrowRight />
                </span>
              </PillarCard>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="journey-section">
        <div className="container">
          <div className="center-head">
            <span className="intro-data">Our Journey</span>
            <h2 className="common-heading">How KV Shops Grew</h2>
          </div>

          <div className="journey-grid">
            {JOURNEY.map((j) => (
              <div className="journey-card" key={j.step}>
                <span className="step-num">{j.step}</span>
                <h3>{j.year}</h3>
                <p>{j.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Wrapper>
  );
};

const Wrapper = styled.div`
  width: 100%;

  .about-hero {
    position: relative;
    overflow: hidden;
    padding: 7.2rem 0 8rem;
    background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
    text-align: center;

    .glow {
      position: absolute;
      border-radius: 50%;
      filter: blur(95px);
      pointer-events: none;
    }

    .g-left {
      width: 38rem;
      height: 38rem;
      top: -12rem;
      left: -10rem;
      background: rgba(16, 185, 129, 0.12);
    }

    .g-right {
      width: 42rem;
      height: 42rem;
      bottom: -14rem;
      right: -10rem;
      background: rgba(14, 165, 233, 0.13);
    }

    .hero-inner {
      position: relative;
      z-index: 1;
      max-width: 82rem;
      margin: 0 auto;
    }

    h1 {
      font-size: clamp(3.2rem, 5vw, 5.4rem);
      color: ${({ theme }) => theme.colors.navy};
      line-height: 1.1;
      margin-bottom: 2rem;

      .grad {
        background: ${({ theme }) => theme.colors.gradient};
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }
    }

    .hero-lead {
      max-width: 66rem;
      margin: 0 auto 3.2rem;
      font-size: clamp(1.55rem, 1.5vw, 1.8rem);
      color: ${({ theme }) => theme.colors.text};
      line-height: 1.7;
    }

    .hero-actions {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 1.4rem;
      flex-wrap: wrap;
    }
  }

  .stats-section {
    margin-top: -3.6rem;
    position: relative;
    z-index: 2;
    padding-bottom: 3rem;
  }

  .stats-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 2rem;
  }

  .stat-card {
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 2rem;
    padding: 2.8rem 2rem;
    text-align: center;
    box-shadow: 0 12px 30px rgba(11, 31, 58, 0.06);
    transition: transform 0.25s ease, box-shadow 0.25s ease,
      border-color 0.25s ease, background 0.25s ease;

    &:hover {
      background: #ffffff;
      border-color: #bae6fd;
      transform: translateY(-4px);
      box-shadow: 0 14px 30px rgba(11, 31, 58, 0.08);
    }

    strong {
      display: block;
      font-family: ${({ theme }) => theme.fonts.heading};
      font-size: clamp(2.8rem, 3.2vw, 3.6rem);
      font-weight: 800;
      background: ${({ theme }) => theme.colors.gradient};
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      margin-bottom: 0.4rem;
    }

    span {
      font-size: 1.4rem;
      font-weight: 600;
      color: ${({ theme }) => theme.colors.muted};
    }
  }

  .story-section {
    padding: 7.2rem 0;
  }

  .story-grid {
    display: grid;
    grid-template-columns: 1.05fr 0.95fr;
    gap: 4.8rem;
    align-items: center;
  }

  .story-copy {
    p {
      font-size: 1.6rem;
      line-height: 1.78;
      color: ${({ theme }) => theme.colors.text};
      margin-bottom: 1.8rem;
    }

    .story-checks {
      margin-top: 2.4rem;
      display: flex;
      flex-direction: column;
      gap: 1.2rem;

      li {
        display: flex;
        align-items: center;
        gap: 1rem;
        font-size: 1.5rem;
        font-weight: 600;
        color: ${({ theme }) => theme.colors.navy};

        svg {
          color: #10b981;
          font-size: 2rem;
          flex-shrink: 0;
        }
      }
    }
  }

  .mv-stack {
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }

  .mv-card {
    border-radius: 2.2rem;
    padding: 3rem;
    box-shadow: 0 12px 32px rgba(11, 31, 58, 0.08);

    .mv-icon {
      width: 4.8rem;
      height: 4.8rem;
      border-radius: 1.3rem;
      display: grid;
      place-items: center;
      font-size: 2.2rem;
      margin-bottom: 1.6rem;
      background: rgba(255, 255, 255, 0.14);
      color: #34d399;

      &.sky {
        background: #e0f2fe;
        color: #0284c7;
      }
    }

    h3 {
      font-size: 2.2rem;
      margin-bottom: 0.8rem;
    }

    p {
      margin: 0;
      font-size: 1.5rem;
      line-height: 1.68;
    }

    &.navy {
      background: ${({ theme }) => theme.colors.gradientNavy};
      color: #ffffff;

      h3 {
        color: #ffffff;
      }

      p {
        color: #cbd5e1;
      }
    }

    &.light {
      background: #ffffff;
      border: 1px solid #e2e8f0;

      h3 {
        color: ${({ theme }) => theme.colors.navy};
      }

      p {
        color: ${({ theme }) => theme.colors.text};
      }
    }
  }

  .trust-strip {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1.2rem;
    flex-wrap: wrap;
    padding: 1.6rem 2rem;
    border-radius: 1.6rem;
    background: #ecfdf5;
    border: 1px solid #a7f3d0;
    color: #065f46;
    font-size: 1.35rem;
    font-weight: 700;

    .stars {
      display: inline-flex;
      gap: 0.3rem;
      color: #f59e0b;

      svg {
        fill: #f59e0b;
      }
    }

    span {
      display: inline-flex;
      align-items: center;
      gap: 0.6rem;
    }
  }

  .values-section {
    padding: 7.2rem 0;
    background: #ffffff;
    border-top: 1px solid #f1f5f9;
    border-bottom: 1px solid #f1f5f9;
  }

  .center-head {
    text-align: center;
    max-width: 62rem;
    margin: 0 auto 4.4rem;

    p {
      color: ${({ theme }) => theme.colors.muted};
      font-size: 1.55rem;
      margin: 0;
    }
  }

  .values-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 2.2rem;
  }

  .value-card {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 2rem;
    padding: 2.8rem 2.2rem;
    transition: transform 0.25s ease, box-shadow 0.25s ease,
      border-color 0.25s ease, background 0.25s ease;

    &:hover {
      background: #ffffff;
      border-color: #bae6fd;
      transform: translateY(-4px);
      box-shadow: 0 14px 30px rgba(11, 31, 58, 0.08);
    }

    .v-icon {
      width: 5.2rem;
      height: 5.2rem;
      border-radius: 1.5rem;
      display: grid;
      place-items: center;
      font-size: 2.3rem;
      margin-bottom: 1.8rem;

      &.sky {
        background: #e0f2fe;
        color: #0284c7;
      }
      &.emerald {
        background: #ecfdf5;
        color: #059669;
      }
      &.amber {
        background: #fef3c7;
        color: #d97706;
      }
      &.rose {
        background: #fff1f2;
        color: #e11d48;
      }
    }

    h3 {
      font-size: 1.8rem;
      color: ${({ theme }) => theme.colors.navy};
      margin-bottom: 0.8rem;
    }

    p {
      font-size: 1.45rem;
      color: ${({ theme }) => theme.colors.muted};
      line-height: 1.65;
      margin: 0;
    }
  }

  .pillars-section {
    padding: 7.2rem 0;
  }

  .pillars-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 2.4rem;
  }

  .journey-section {
    padding: 6.4rem 0 2rem;
    background: #ffffff;
    border-top: 1px solid #f1f5f9;
  }

  .journey-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 2.2rem;
  }

  .journey-card {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 2rem;
    padding: 2.6rem 2.2rem;
    transition: transform 0.25s ease, box-shadow 0.25s ease,
      border-color 0.25s ease, background 0.25s ease;

    &:hover {
      background: #ffffff;
      border-color: #bae6fd;
      transform: translateY(-4px);
      box-shadow: 0 14px 30px rgba(11, 31, 58, 0.08);
    }

    .step-num {
      display: inline-block;
      font-family: ${({ theme }) => theme.fonts.heading};
      font-size: 2.8rem;
      font-weight: 800;
      background: ${({ theme }) => theme.colors.gradient};
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      margin-bottom: 1rem;
    }

    h3 {
      font-size: 1.85rem;
      color: ${({ theme }) => theme.colors.navy};
      margin-bottom: 0.8rem;
    }

    p {
      font-size: 1.45rem;
      color: ${({ theme }) => theme.colors.muted};
      line-height: 1.65;
      margin: 0;
    }
  }

  /* Tablet: 700px - 1023px */
  @media (max-width: 1023px) {
    .stats-grid,
    .values-grid,
    .journey-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .story-grid {
      grid-template-columns: 1fr;
      gap: 3.6rem;
    }

    .pillars-grid {
      grid-template-columns: 1fr;
    }
  }

  /* Mobile: 300px - 699px */
  @media (max-width: 699px) {
    .about-hero {
      padding: 4.4rem 0 6.4rem;
    }

    .about-hero .hero-actions {
      flex-direction: column;
      align-items: stretch;

      a,
      button {
        width: 100%;
      }
    }

    .stats-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 1.2rem;
    }

    .stat-card {
      padding: 2rem 1.4rem;
    }

    .story-section,
    .values-section,
    .pillars-section,
    .journey-section {
      padding: 4.8rem 0;
    }

    .values-grid,
    .journey-grid {
      grid-template-columns: 1fr;
    }

    .mv-card {
      padding: 2.2rem;
    }
  }
`;

const PillarCard = styled(NavLink)`
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  padding: 3.2rem;
  border-radius: 2.4rem;
  background: ${({ $bg }) => $bg};
  border: 1px solid ${({ $border }) => $border};
  text-decoration: none;
  transition: transform 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 18px 34px rgba(11, 31, 58, 0.1);

    .p-link {
      gap: 1rem;
    }
  }

  .p-tag {
    font-size: 1.18rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: ${({ $accent }) => $accent};
  }

  h3 {
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 2.6rem;
    font-weight: 800;
    color: ${({ theme }) => theme.colors.navy};
  }

  p {
    flex: 1;
    font-size: 1.5rem;
    color: #475569;
    line-height: 1.65;
    margin: 0;
  }

  .p-link {
    margin-top: 1rem;
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 1.45rem;
    font-weight: 700;
    color: ${({ $accent }) => $accent};
    transition: gap 0.2s ease;
  }

  @media (max-width: 699px) {
    padding: 2.4rem;
  }
`;

export default About;
