import React, { useEffect } from "react";
import { toast } from "react-toastify";
import styled from "styled-components";
import {
  FiMapPin,
  FiPhone,
  FiMail,
  FiClock,
  FiSend,
} from "react-icons/fi";
import { Button } from "./styles/Button";
import InteractiveMap from "./components/InteractiveMap";

const Contact = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    try {
      const response = await fetch(form.action, {
        method: form.method,
        body: formData,
        headers: { Accept: "application/json" },
      });
      if (response.ok) {
        toast.success("Thank you for your message! We will get back to you soon.");
        form.reset();
      } else {
        toast.error("Oops! There was a problem submitting your message.");
      }
    } catch {
      toast.error("Network error. Please try again.");
    }
  };

  return (
    <Wrapper>
      <div className="contact-banner">
        <div className="container">
          <span className="intro-data">Get In Touch</span>
          <h1>We’d Love to Hear From You</h1>
          <p>
            Have a question about an order, product, or partnership? Our support
            team responds within 24 hours.
          </p>
        </div>
      </div>

      <div className="container">
        <div className="contact-grid">
          {/* Info Side */}
          <div className="info-cards">
            <div className="info-tile">
              <div className="icon sky">
                <FiMapPin />
              </div>
              <div>
                <h3>Visit Us</h3>
                <p>Rajkot, Gujarat, India</p>
              </div>
            </div>

            <div className="info-tile">
              <div className="icon emerald">
                <FiPhone />
              </div>
              <div>
                <h3>Call Support</h3>
                <p>
                  <a href="tel:+9112345678988">+91 12345 67898</a>
                </p>
              </div>
            </div>

            <div className="info-tile">
              <div className="icon amber">
                <FiMail />
              </div>
              <div>
                <h3>Email Us</h3>
                <p>
                  <a href="mailto:support@kvshops.com">
                    support@kvshops.com
                  </a>
                </p>
              </div>
            </div>

            <div className="info-tile">
              <div className="icon navy">
                <FiClock />
              </div>
              <div>
                <h3>Working Hours</h3>
                <p>Mon – Sat, 9:00 AM – 8:00 PM IST</p>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="form-card">
            <h2>Send Us a Message</h2>
            <p className="form-sub">
              Fill out the form below and our team will reach right back out.
            </p>
            <form
              action="https://formspree.io/f/xblrjbwv"
              method="POST"
              onSubmit={handleSubmit}
              className="contact-form"
            >
              <div className="field">
                <label htmlFor="username">Your Name</label>
                <input
                  id="username"
                  type="text"
                  placeholder="Enter your name"
                  name="username"
                  required
                  autoComplete="off"
                />
              </div>

              <div className="field">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  name="Email"
                  required
                  autoComplete="off"
                />
              </div>

              <div className="field">
                <label htmlFor="messages">Message</label>
                <textarea
                  id="messages"
                  name="messages"
                  placeholder="How can we help you?"
                  rows="5"
                  required
                  autoComplete="off"
                />
              </div>

              <Button type="submit" className="send-btn">
                <FiSend /> Send Message
              </Button>
            </form>
          </div>
        </div>

        {/* Map Card — native tile map (zero iframe shrink bug) */}
        <InteractiveMap />
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  padding-bottom: 4rem;

  .contact-banner {
    background: linear-gradient(135deg, #ffffff 0%, #f0f9ff 55%, #ecfdf5 100%);
    border-bottom: 1px solid #e2e8f0;
    padding: 5rem 0;
    margin-bottom: 4.4rem;
    text-align: center;

    h1 {
      font-size: clamp(2.8rem, 4.2vw, 4.6rem);
      color: ${({ theme }) => theme.colors.navy};
      margin-bottom: 1rem;
    }

    p {
      max-width: 58rem;
      margin: 0 auto;
      color: ${({ theme }) => theme.colors.muted};
      font-size: 1.6rem;
    }
  }

  .contact-grid {
    display: grid;
    grid-template-columns: 0.9fr 1.1fr;
    gap: 3.2rem;
    margin-bottom: 4rem;
    align-items: start;
  }

  .info-cards {
    display: flex;
    flex-direction: column;
    gap: 1.6rem;
  }

  .info-tile {
    display: flex;
    align-items: center;
    gap: 1.6rem;
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 1.8rem;
    padding: 2.2rem;
    box-shadow: 0 4px 16px rgba(15, 23, 42, 0.04);
    transition: transform 0.2s ease, border-color 0.2s ease;

    &:hover {
      transform: translateY(-2px);
      border-color: #bae6fd;
    }

    .icon {
      width: 5.2rem;
      height: 5.2rem;
      border-radius: 1.4rem;
      display: grid;
      place-items: center;
      font-size: 2.2rem;
      flex-shrink: 0;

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
      &.navy {
        background: #e2e8f0;
        color: #0b1f3a;
      }
    }

    h3 {
      font-size: 1.65rem;
      color: ${({ theme }) => theme.colors.navy};
      margin-bottom: 0.3rem;
    }

    p {
      margin: 0;
      font-size: 1.45rem;
      color: ${({ theme }) => theme.colors.muted};

      a:hover {
        color: ${({ theme }) => theme.colors.primary};
      }
    }
  }

  .form-card {
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 2.4rem;
    padding: 3.6rem;
    box-shadow: 0 8px 28px rgba(15, 23, 42, 0.05);

    h2 {
      font-size: 2.4rem;
      color: ${({ theme }) => theme.colors.navy};
      margin-bottom: 0.6rem;
    }

    .form-sub {
      color: ${({ theme }) => theme.colors.muted};
      margin-bottom: 2.6rem;
      font-size: 1.5rem;
    }
  }

  .contact-form {
    display: flex;
    flex-direction: column;
    gap: 2rem;

    .field {
      display: flex;
      flex-direction: column;
      gap: 0.7rem;

      label {
        font-family: ${({ theme }) => theme.fonts.heading};
        font-size: 1.38rem;
        font-weight: 700;
        color: ${({ theme }) => theme.colors.navy};
      }

      input,
      textarea {
        width: 100%;
        background: #f8fafc;
        border: 1.5px solid #e2e8f0;
        padding: 1.3rem 1.6rem;
        border-radius: 1.2rem;
        font-size: 1.5rem;

        &:focus {
          background: #fff;
        }
      }

      textarea {
        resize: vertical;
        min-height: 13rem;
      }
    }

    .send-btn {
      align-self: flex-start;
      min-width: 20rem;
    }
  }

  .map-card {
    position: relative;
    width: 100%;
    height: 40rem;
    border-radius: 2.4rem;
    overflow: hidden;
    border: 1px solid #e2e8f0;
    background: #f1f5f9;
    box-shadow: 0 8px 28px rgba(15, 23, 42, 0.05);
  }

  .map-iframe {
    position: absolute;
    inset: 0;
    width: 100% !important;
    height: 100% !important;
    min-width: 100%;
    min-height: 100%;
    border: 0;
    display: block;
  }

  .open-map-pill {
    position: absolute;
    right: 1.4rem;
    bottom: 1.4rem;
    z-index: 2;
    padding: 0.75rem 1.4rem;
    border-radius: 999px;
    background: rgba(11, 31, 58, 0.92);
    color: #ffffff;
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 1.25rem;
    font-weight: 700;
    text-decoration: none;
    box-shadow: 0 6px 18px rgba(11, 31, 58, 0.28);
    backdrop-filter: blur(8px);
    transition: transform 0.2s ease, background 0.2s ease;

    &:hover {
      background: ${({ theme }) => theme.colors.primary};
      transform: translateY(-2px);
    }
  }

  @media (max-width: 1023px) {
    .contact-grid {
      grid-template-columns: 1fr;
    }

    .map-card {
      height: 34rem;
      border-radius: 2rem;
    }
  }

  @media (max-width: 699px) {
    .contact-banner {
      padding: 3.6rem 0;
      margin-bottom: 2.8rem;
    }

    .form-card {
      padding: 2.2rem;
      border-radius: 1.8rem;
    }

    .contact-form .send-btn {
      width: 100%;
    }

    .map-card {
      height: 28rem;
      border-radius: 1.8rem;
    }

    .open-map-pill {
      right: 1rem;
      bottom: 1rem;
      font-size: 1.15rem;
      padding: 0.65rem 1.2rem;
    }
  }
`;

export default Contact;
