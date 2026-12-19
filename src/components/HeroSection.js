import { NavLink } from "react-router-dom";
import styled from "styled-components";
import { FiArrowRight, FiShoppingBag, FiTruck, FiShield, FiStar } from "react-icons/fi";
import { Button } from "../styles/Button";

const HeroSection = ({ myData }) => {
  const { name } = myData;

  return (
    <Wrapper>
      <div className="bg-glow glow-left" aria-hidden="true" />
      <div className="bg-glow glow-right" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-content">
          <span className="eyebrow">
            <span className="pulse-dot" />
            Welcome to {name}
          </span>

          <h1>
            Shop Smart.
            <br />
            <span className="gradient-text">Live Better.</span>
          </h1>

          <p className="hero-desc">
            Discover curated <strong>Beauty</strong>,{" "}
            <strong>Accessories</strong> &amp; <strong>Clothes</strong> —
            backed by fast delivery, secure checkout, and effortless style
            tailored for everyday elegance.
          </p>

          <div className="hero-cta">
            <NavLink to="/products">
              <Button className="primary-cta">
                <FiShoppingBag />
                Shop Now
                <FiArrowRight />
              </Button>
            </NavLink>
            <NavLink to="/about">
              <Button $variant="outline" className="secondary-cta">
                Explore Story
              </Button>
            </NavLink>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <strong>1000+</strong>
              <span>Happy Brands</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <strong>24/7</strong>
              <span>Fast Support</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <strong>4.9/5</strong>
              <span>Avg. Rating</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="image-frame">
            <img
              src="/images/hero.jpg"
              alt="Happy family shopping at KV Shops"
              className="hero-img"
            />
          </div>

          <div className="float-card card-top">
            <div className="fc-icon emerald">
              <FiTruck />
            </div>
            <div>
              <strong>Free Delivery</strong>
              <span>On all orders</span>
            </div>
          </div>

          <div className="float-card card-bottom">
            <div className="fc-icon sky">
              <FiShield />
            </div>
            <div>
              <strong>100% Secure</strong>
              <span>
                <FiStar className="star-inline" /> Trusted checkout
              </span>
            </div>
          </div>
        </div>
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  position: relative;
  overflow: hidden;
  padding: 6.4rem 0 8rem;
  background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);

  .bg-glow {
    position: absolute;
    border-radius: 50%;
    filter: blur(90px);
    pointer-events: none;
    z-index: 0;
  }

  .glow-left {
    width: 42rem;
    height: 42rem;
    top: -14rem;
    left: -12rem;
    background: rgba(16, 185, 129, 0.12);
  }

  .glow-right {
    width: 48rem;
    height: 48rem;
    top: -8rem;
    right: -14rem;
    background: rgba(14, 165, 233, 0.14);
  }

  .hero-grid {
    position: relative;
    z-index: 1;
    display: grid;
    grid-template-columns: 1.05fr 0.95fr;
    align-items: center;
    gap: 5.6rem;
  }

  .hero-content {
    animation: vsFadeUp 0.6s ease both;
  }

  .eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 0.8rem;
    padding: 0.6rem 1.4rem;
    border-radius: 999px;
    background: #ecfdf5;
    border: 1px solid #a7f3d0;
    color: #047857;
    font-size: 1.3rem;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    margin-bottom: 2rem;

    .pulse-dot {
      width: 0.8rem;
      height: 0.8rem;
      border-radius: 50%;
      background: #10b981;
      box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.22);
    }
  }

  h1 {
    font-size: clamp(3.6rem, 5.2vw, 6.2rem);
    font-weight: 800;
    line-height: 1.08;
    letter-spacing: -0.035em;
    color: ${({ theme }) => theme.colors.navy};
    margin-bottom: 2rem;

    .gradient-text {
      background: ${({ theme }) => theme.colors.gradient};
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
  }

  .hero-desc {
    font-size: clamp(1.55rem, 1.4vw, 1.75rem);
    color: ${({ theme }) => theme.colors.text};
    line-height: 1.7;
    max-width: 52rem;
    margin-bottom: 3.2rem;
  }

  .hero-cta {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 1.4rem;
    margin-bottom: 4rem;
  }

  .hero-stats {
    display: inline-flex;
    align-items: center;
    gap: 2.6rem;
    padding: 1.8rem 2.6rem;
    border-radius: 1.6rem;
    background: rgba(255, 255, 255, 0.85);
    border: 1px solid #e2e8f0;
    box-shadow: 0 6px 24px rgba(15, 23, 42, 0.04);

    .stat-item {
      display: flex;
      flex-direction: column;
      gap: 0.2rem;

      strong {
        font-family: ${({ theme }) => theme.fonts.heading};
        font-size: 2rem;
        font-weight: 800;
        color: ${({ theme }) => theme.colors.navy};
      }

      span {
        font-size: 1.25rem;
        font-weight: 500;
        color: ${({ theme }) => theme.colors.muted};
      }
    }

    .stat-divider {
      width: 1px;
      height: 3.4rem;
      background: #e2e8f0;
    }
  }

  .hero-visual {
    position: relative;
    padding: 1.6rem;
    animation: vsFadeUp 0.75s ease 0.1s both;
  }

  .image-frame {
    position: relative;
    border-radius: 2.8rem;
    overflow: hidden;
    aspect-ratio: 4 / 3.2;
    box-shadow: 0 28px 60px rgba(11, 31, 58, 0.16);
    border: 6px solid #ffffff;

    &::after {
      content: "";
      position: absolute;
      inset: 0;
      background: linear-gradient(
        180deg,
        transparent 60%,
        rgba(11, 31, 58, 0.22) 100%
      );
      pointer-events: none;
    }
  }

  .hero-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s ease;
  }

  .image-frame:hover .hero-img {
    transform: scale(1.03);
  }

  .float-card {
    position: absolute;
    z-index: 2;
    display: flex;
    align-items: center;
    gap: 1.2rem;
    padding: 1.2rem 1.8rem;
    border-radius: 1.6rem;
    background: rgba(255, 255, 255, 0.94);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(226, 232, 240, 0.9);
    box-shadow: 0 14px 32px rgba(11, 31, 58, 0.12);

    strong {
      display: block;
      font-family: ${({ theme }) => theme.fonts.heading};
      font-size: 1.4rem;
      font-weight: 700;
      color: ${({ theme }) => theme.colors.navy};
    }

    span {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      font-size: 1.2rem;
      color: ${({ theme }) => theme.colors.muted};
    }

    .star-inline {
      color: #f59e0b;
    }
  }

  .fc-icon {
    width: 4.2rem;
    height: 4.2rem;
    border-radius: 1.2rem;
    display: grid;
    place-items: center;
    font-size: 2rem;

    &.emerald {
      background: #ecfdf5;
      color: #059669;
    }

    &.sky {
      background: #e0f2fe;
      color: #0284c7;
    }
  }

  .card-top {
    top: -0.4rem;
    right: 0;
  }

  .card-bottom {
    bottom: -0.4rem;
    left: 0;
  }

  /* Tablet: 700px - 1023px */
  @media (max-width: 1023px) {
    padding: 4.8rem 0 6.4rem;

    .hero-grid {
      grid-template-columns: 1fr;
      gap: 4.4rem;
      text-align: center;
    }

    .hero-desc {
      margin-left: auto;
      margin-right: auto;
    }

    .hero-cta {
      justify-content: center;
    }

    .hero-stats {
      margin: 0 auto;
    }

    .hero-visual {
      max-width: 60rem;
      margin: 0 auto;
      width: 100%;
    }
  }

  /* Mobile: 300px - 699px */
  @media (max-width: 699px) {
    padding: 3.2rem 0 4.8rem;

    .hero-cta {
      flex-direction: column;
      align-items: stretch;
      margin-bottom: 2.8rem;

      a,
      button {
        width: 100%;
      }
    }

    .hero-stats {
      width: 100%;
      justify-content: space-between;
      gap: 1.2rem;
      padding: 1.4rem 1.6rem;

      .stat-item strong {
        font-size: 1.7rem;
      }

      .stat-item span {
        font-size: 1.15rem;
      }
    }

    .hero-visual {
      padding: 0;
    }

    .image-frame {
      border-radius: 2rem;
      border-width: 4px;
    }

    .float-card {
      padding: 0.9rem 1.2rem;
      border-radius: 1.2rem;
      gap: 0.8rem;

      .fc-icon {
        width: 3.4rem;
        height: 3.4rem;
        font-size: 1.6rem;
      }

      strong {
        font-size: 1.2rem;
      }

      span {
        font-size: 1.05rem;
      }
    }

    .card-top {
      top: 1rem;
      right: 1rem;
    }

    .card-bottom {
      bottom: 1rem;
      left: 1rem;
    }
  }
`;

export default HeroSection;
