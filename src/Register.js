import React, { useState } from "react";
import { toast } from "react-toastify";
import styled from "styled-components";
import { Link, useNavigate } from "react-router-dom";
import {
  FiUser,
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiArrowRight,
} from "react-icons/fi";
import { Button } from "./styles/Button";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [showPwd, setShowPwd] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const exists = users.some((u) => u.email === formData.email);
    if (exists) {
      toast.warn("Email already registered. Please login.");
      return;
    }
    users.push({
      name: formData.name,
      email: formData.email,
      password: formData.password,
    });
    localStorage.setItem("users", JSON.stringify(users));
    toast.success("Registration successful! Please login.");
    setTimeout(() => navigate("/login"), 1200);
  };

  return (
    <Wrapper>
      <div className="container">
        <div className="auth-card">
          <div className="auth-head">
            <img
              src="/images/kv-logo.svg"
              alt="KV Shops"
              className="auth-logo"
            />
            <h1>Create Account</h1>
            <p>Join KV Shops for faster checkout and exclusive member offers.</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="field">
              <label htmlFor="reg-name">Full Name</label>
              <div className="input-wrap">
                <FiUser className="input-icon" />
                <input
                  id="reg-name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  autoComplete="name"
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="reg-email">Email Address</label>
              <div className="input-wrap">
                <FiMail className="input-icon" />
                <input
                  id="reg-email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="reg-password">Password</label>
              <div className="input-wrap">
                <FiLock className="input-icon" />
                <input
                  id="reg-password"
                  type={showPwd ? "text" : "password"}
                  name="password"
                  placeholder="Create a strong password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  className="eye-btn"
                  onClick={() => setShowPwd((p) => !p)}
                  aria-label={showPwd ? "Hide password" : "Show password"}
                >
                  {showPwd ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            <Button type="submit" className="submit-btn">
              Create Account <FiArrowRight />
            </Button>
          </form>

          <p className="switch-text">
            Already have an account?{" "}
            <Link to="/login" className="switch-link">
              Sign in here
            </Link>
          </p>
        </div>
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  padding: 6.4rem 0 3rem;
  background: radial-gradient(
      circle at 20% 20%,
      rgba(16, 185, 129, 0.1),
      transparent 45%
    ),
    radial-gradient(
      circle at 80% 80%,
      rgba(14, 165, 233, 0.12),
      transparent 45%
    ),
    ${({ theme }) => theme.colors.bg};

  .auth-card {
    max-width: 46rem;
    margin: 0 auto;
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 2.4rem;
    padding: 4rem 3.6rem;
    box-shadow: 0 20px 50px rgba(11, 31, 58, 0.08);
  }

  .auth-head {
    text-align: center;
    margin-bottom: 3rem;

    .auth-logo {
      height: 5.4rem;
      width: auto;
      margin: 0 auto 2rem;
    }

    h1 {
      font-size: 2.8rem;
      color: ${({ theme }) => theme.colors.navy};
      margin-bottom: 0.6rem;
    }

    p {
      color: ${({ theme }) => theme.colors.muted};
      font-size: 1.48rem;
      margin: 0;
    }
  }

  .auth-form {
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }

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
  }

  .input-wrap {
    position: relative;
    display: flex;
    align-items: center;

    .input-icon {
      position: absolute;
      left: 1.4rem;
      font-size: 1.8rem;
      color: #64748b;
      pointer-events: none;
    }

    input {
      width: 100%;
      padding: 1.35rem 4.2rem 1.35rem 4.4rem;
      border-radius: 1.2rem;
      background: #f8fafc;
      border: 1.5px solid #e2e8f0;
      font-size: 1.5rem;

      &:focus {
        background: #fff;
      }
    }

    .eye-btn {
      position: absolute;
      right: 1.2rem;
      border: none;
      background: transparent;
      color: #64748b;
      font-size: 1.8rem;
      display: grid;
      place-items: center;
      cursor: pointer;
      padding: 0.4rem;

      &:hover {
        color: ${({ theme }) => theme.colors.navy};
      }
    }
  }

  .submit-btn {
    width: 100%;
    margin-top: 0.6rem;
    min-height: 5rem;
    font-size: 1.55rem;
  }

  .switch-text {
    text-align: center;
    margin: 2.4rem 0 0;
    font-size: 1.45rem;
    color: ${({ theme }) => theme.colors.muted};

    .switch-link {
      color: ${({ theme }) => theme.colors.primary};
      font-weight: 700;

      &:hover {
        text-decoration: underline;
      }
    }
  }

  @media (max-width: 699px) {
    padding: 3.6rem 0 1.6rem;

    .auth-card {
      padding: 2.8rem 2rem;
      border-radius: 2rem;
    }
  }
`;

export default Register;
