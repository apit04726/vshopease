import React, { useState } from "react";
import { toast } from "react-toastify";
import styled from "styled-components";
import { NavLink } from "react-router-dom";
import { Button } from "../styles/Button";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaArrowRight,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Footer = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.target;
    const data = new FormData(form);

    try {
      const response = await fetch(form.action, {
        method: form.method,
        body: data,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setIsSubmitted(true);
        form.reset();
        toast.success("Subscribed! Welcome to KV Shops updates.");
      } else {
        toast.error("Oops! There was a problem submitting your email.");
      }
    } catch {
      toast.error("Network error. Please try again.");
    }
  };

  return (
    <Wrapper>
      {/* Floating CTA Bridge */}
      <div className="container cta-wrap">
        <div className="cta-card">
          <div className="cta-copy">
            <span className="cta-eyebrow">Smart Shopping Starts Here</span>
            <h3>Ready to upgrade your shopping experience?</h3>
            <p>Discover trending collections, fast delivery & exclusive deals.</p>
          </div>
          <div className="cta-actions">
            <NavLink to="/products">
              <Button $variant="dark" className="cta-btn">
                Start Shopping <FaArrowRight />
              </Button>
            </NavLink>
            <NavLink to="/contact" className="cta-link">
              Talk to us
            </NavLink>
          </div>
        </div>
      </div>

      {/* Main Dark Footer */}
      <footer className="footer-main">
        <div className="container footer-grid">
          <div className="footer-brand">
            <NavLink to="/" className="footer-logo">
              <span className="v">KV</span>
              <span className="shop">&nbsp;Shops</span>
            </NavLink>
            <p className="footer-desc">
              Curated essentials, modern electronics, fashion & lifestyle picks
              delivered fast with secure checkout and hassle-free returns.
            </p>
            <div className="social-row">
              <a
                href="https://twitter.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
              >
                <FaTwitter />
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <FaFacebookF />
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
              <a
                href="https://www.youtube.com/@DigitizeInfoSystem"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
              >
                <FaYoutube />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li>
                <NavLink to="/">Home</NavLink>
              </li>
              <li>
                <NavLink to="/products">All Products</NavLink>
              </li>
              <li>
                <NavLink to="/about">About Us</NavLink>
              </li>
              <li>
                <NavLink to="/contact">Contact Support</NavLink>
              </li>
              <li>
                <NavLink to="/cart">Shopping Cart</NavLink>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact Us</h4>
            <ul className="contact-list">
              <li>
                <FaMapMarkerAlt className="ci" />
                <span>Rajkot, Gujarat, India</span>
              </li>
              <li>
                <FaPhoneAlt className="ci" />
                <a href="tel:+9112345678988">+91 12345 67898</a>
              </li>
              <li>
                <FaEnvelope className="ci" />
                <a href="mailto:support@kvshops.com">support@kvshops.com</a>
              </li>
            </ul>
          </div>

          <div className="footer-col footer-newsletter">
            <h4>Stay in the loop</h4>
            <p>Get early access to drops, flash sales & member offers.</p>
            {isSubmitted ? (
              <div className="subscribed-pill">
                Thanks for subscribing! Check your inbox.
              </div>
            ) : (
              <form
                action="https://formspree.io/f/xblrjbwv"
                method="POST"
                onSubmit={handleSubmit}
                className="subscribe-form"
              >
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  required
                  aria-label="Email address"
                />
                <button type="submit">Subscribe</button>
              </form>
            )}
          </div>
        </div>

        <div className="footer-bottom">
          <div className="container bottom-inner">
            <p>© {new Date().getFullYear()} KV Shops. All rights reserved.</p>
            <div className="bottom-links">
              <span>Privacy Policy</span>
              <span className="dot">•</span>
              <span>Terms & Conditions</span>
            </div>
          </div>
        </div>
      </footer>
    </Wrapper>
  );
};

const Wrapper = styled.div`
  margin-top: 8rem;
  position: relative;

  .cta-wrap {
    position: relative;
    z-index: 2;
    margin-bottom: -7.5rem;
  }

  .cta-card {
    background: ${({ theme }) => theme.colors.gradient};
    border-radius: 2.4rem;
    padding: 4.4rem 4.8rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 3rem;
    box-shadow: 0 20px 50px rgba(14, 165, 233, 0.28);
  }

  .cta-copy {
    max-width: 58rem;

    .cta-eyebrow {
      display: inline-block;
      font-size: 1.2rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: rgba(255, 255, 255, 0.9);
      margin-bottom: 0.8rem;
    }

    h3 {
      font-size: clamp(2.2rem, 2.8vw, 3.2rem);
      font-weight: 800;
      color: #fff;
      margin-bottom: 0.8rem;
    }

    p {
      font-size: 1.55rem;
      color: rgba(255, 255, 255, 0.92);
      margin: 0;
    }
  }

  .cta-actions {
    display: flex;
    align-items: center;
    gap: 2rem;
    flex-shrink: 0;

    .cta-btn {
      background: #0b1f3a;
      color: #fff;
      box-shadow: 0 10px 24px rgba(11, 31, 58, 0.28);
    }

    .cta-link {
      font-family: ${({ theme }) => theme.fonts.heading};
      font-size: 1.5rem;
      font-weight: 700;
      color: #fff;
      border-bottom: 2px solid rgba(255, 255, 255, 0.6);
      padding-bottom: 0.2rem;
      transition: border-color 0.2s ease;

      &:hover {
        border-color: #fff;
      }
    }
  }

  .footer-main {
    background: ${({ theme }) => theme.colors.footer_bg};
    color: #cbd5e1;
    padding-top: 13.5rem;
  }

  .footer-grid {
    display: grid;
    grid-template-columns: 1.4fr 0.85fr 1fr 1.3fr;
    gap: 4.8rem;
    padding-bottom: 6rem;
  }

  .footer-logo {
    display: inline-flex;
    align-items: center;
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 2.8rem;
    font-weight: 800;
    letter-spacing: -0.03em;
    margin-bottom: 1.6rem;

    .v {
      color: #ffffff;
    }
    .shop {
      background: ${({ theme }) => theme.colors.gradient};
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
  }

  .footer-desc {
    color: #94a3b8;
    font-size: 1.45rem;
    line-height: 1.7;
    margin-bottom: 2.2rem;
    max-width: 34rem;
  }

  .social-row {
    display: flex;
    gap: 1rem;

    a {
      width: 4rem;
      height: 4rem;
      border-radius: 1.1rem;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.12);
      color: #e2e8f0;
      display: grid;
      place-items: center;
      font-size: 1.6rem;
      transition: all 0.2s ease;

      &:hover {
        background: ${({ theme }) => theme.colors.gradient};
        border-color: transparent;
        color: #fff;
        transform: translateY(-2px);
      }
    }
  }

  .footer-col {
    h4 {
      color: #fff;
      font-size: 1.6rem;
      font-weight: 700;
      margin-bottom: 1.8rem;
    }

    ul {
      display: flex;
      flex-direction: column;
      gap: 1.1rem;
    }

    li a {
      color: #94a3b8;
      font-size: 1.45rem;
      transition: color 0.2s ease, padding-left 0.2s ease;

      &:hover {
        color: #38bdf8;
        padding-left: 0.4rem;
      }
    }
  }

  .contact-list li {
    display: flex;
    align-items: center;
    gap: 1rem;
    color: #94a3b8;
    font-size: 1.45rem;

    .ci {
      color: #10b981;
      font-size: 1.4rem;
      flex-shrink: 0;
    }

    a:hover {
      color: #38bdf8;
      padding-left: 0;
    }
  }

  .footer-newsletter {
    p {
      color: #94a3b8;
      font-size: 1.4rem;
      margin-bottom: 1.6rem;
    }

    .subscribe-form {
      display: flex;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.14);
      border-radius: 1.2rem;
      padding: 0.5rem;
      gap: 0.6rem;

      input {
        flex: 1;
        min-width: 0;
        background: transparent;
        border: none;
        color: #fff;
        padding: 1rem 1.2rem;
        font-size: 1.4rem;

        &::placeholder {
          color: #64748b;
        }

        &:focus {
          box-shadow: none;
        }
      }

      button {
        border: none;
        border-radius: 0.9rem;
        padding: 1rem 1.8rem;
        background: ${({ theme }) => theme.colors.gradient};
        color: #fff;
        font-family: ${({ theme }) => theme.fonts.heading};
        font-size: 1.35rem;
        font-weight: 700;
        cursor: pointer;
        white-space: nowrap;
        transition: opacity 0.2s ease, transform 0.2s ease;

        &:hover {
          opacity: 0.92;
          transform: translateY(-1px);
        }
      }
    }

    .subscribed-pill {
      padding: 1.2rem 1.6rem;
      border-radius: 1.2rem;
      background: rgba(16, 185, 129, 0.16);
      border: 1px solid rgba(16, 185, 129, 0.4);
      color: #6ee7b7;
      font-size: 1.38rem;
      font-weight: 500;
    }
  }

  .footer-bottom {
    border-top: 1px solid rgba(255, 255, 255, 0.08);
    padding: 2.2rem 0;

    .bottom-inner {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1.6rem;
      flex-wrap: wrap;
    }

    p {
      color: #64748b;
      font-size: 1.35rem;
      margin: 0;
    }

    .bottom-links {
      display: flex;
      align-items: center;
      gap: 1rem;
      color: #94a3b8;
      font-size: 1.3rem;
      font-weight: 500;

      .dot {
        color: #475569;
      }
    }
  }

  /* Tablet: 700px - 1023px */
  @media (max-width: 1023px) {
    .cta-card {
      flex-direction: column;
      align-items: flex-start;
      padding: 3.6rem 3.2rem;
    }

    .footer-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 3.6rem;
    }

    .footer-bottom {
      padding-bottom: 10.4rem;
    }
  }

  /* Mobile: 300px - 699px */
  @media (max-width: 699px) {
    margin-top: 6rem;

    .cta-wrap {
      margin-bottom: -5.5rem;
    }

    .cta-card {
      padding: 2.8rem 2.2rem;
      border-radius: 2rem;
    }

    .cta-actions {
      width: 100%;
      flex-direction: column;
      align-items: stretch;
      gap: 1.4rem;
      text-align: center;

      a,
      button {
        width: 100%;
      }

      .cta-link {
        border-bottom: none;
        padding: 0.4rem 0;
      }
    }

    .footer-main {
      padding-top: 10rem;
    }

    .footer-grid {
      grid-template-columns: 1fr;
      gap: 3.2rem;
      padding-bottom: 4rem;
    }

    .subscribe-form {
      flex-direction: column;

      button {
        width: 100%;
        padding: 1.2rem;
      }
    }

    .footer-bottom {
      padding-bottom: calc(9rem + env(safe-area-inset-bottom));

      .bottom-inner {
        flex-direction: column;
        text-align: center;
      }
    }
  }
`;

export default Footer;
