import React, { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import styled from "styled-components";
import {
  FiHome,
  FiGrid,
  FiShoppingCart,
  FiInfo,
  FiUser,
  FiLogIn,
} from "react-icons/fi";
import { useCartContext } from "../context/cart_context";

const MobileBottomNav = () => {
  const { total_item } = useCartContext();
  const { pathname } = useLocation();
  const [isLoggedIn, setIsLoggedIn] = useState(
    () => !!localStorage.getItem("token")
  );

  useEffect(() => {
    const syncAuth = () => setIsLoggedIn(!!localStorage.getItem("token"));
    window.addEventListener("storage", syncAuth);
    window.addEventListener("userChanged", syncAuth);
    return () => {
      window.removeEventListener("storage", syncAuth);
      window.removeEventListener("userChanged", syncAuth);
    };
  }, []);

  const isShopActive =
    pathname.startsWith("/products") ||
    pathname.startsWith("/kvshops") ||
    pathname.startsWith("/vshopease");
  const isCartActive =
    pathname.startsWith("/cart") || pathname.startsWith("/checkout");
  const isAccountActive =
    pathname.startsWith("/login") || pathname.startsWith("/register");

  return (
    <Bar aria-label="Mobile navigation">
      <div className="tabs">
        <NavLink to="/" end className="tab-item">
          <span className="icon-box">
            <FiHome />
          </span>
          <span className="label">Home</span>
        </NavLink>

        <NavLink
          to="/products"
          className={`tab-item ${isShopActive ? "active" : ""}`}
        >
          <span className="icon-box">
            <FiGrid />
          </span>
          <span className="label">Shop</span>
        </NavLink>

        <NavLink
          to="/cart"
          className={`tab-item cart-tab ${isCartActive ? "active" : ""}`}
          aria-label={`Cart with ${total_item} items`}
        >
          <span className="cart-fab">
            <FiShoppingCart />
            {total_item > 0 && <span className="badge">{total_item}</span>}
          </span>
          <span className="label">Cart</span>
        </NavLink>

        <NavLink to="/about" className="tab-item">
          <span className="icon-box">
            <FiInfo />
          </span>
          <span className="label">About</span>
        </NavLink>

        <NavLink
          to={isLoggedIn ? "/cart" : "/login"}
          className={`tab-item ${isAccountActive ? "active" : ""}`}
        >
          <span className="icon-box">
            {isLoggedIn ? <FiUser /> : <FiLogIn />}
          </span>
          <span className="label">{isLoggedIn ? "Account" : "Login"}</span>
        </NavLink>
      </div>
    </Bar>
  );
};

const Bar = styled.nav`
  /* Completely hidden on ALL desktop screens (1024px+) */
  display: none;

  /* Tablet & Mobile ONLY: 300px - 1023px */
  @media (max-width: 1023px) {
    display: block;
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 980;
    padding: 0 1.6rem max(1.2rem, env(safe-area-inset-bottom));
    pointer-events: none;

    .tabs {
      pointer-events: auto;
      max-width: 56rem;
      margin: 0 auto;
      height: 6.8rem;
      padding: 0.6rem 1rem;
      border-radius: 2.2rem;
      background: rgba(255, 255, 255, 0.94);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border: 1px solid rgba(226, 232, 240, 0.95);
      box-shadow: 0 12px 32px rgba(11, 31, 58, 0.14),
        0 2px 6px rgba(11, 31, 58, 0.06);
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      align-items: center;
      gap: 0.2rem;
    }

    .tab-item {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 0.35rem;
      height: 100%;
      border-radius: 1.4rem;
      color: #64748b;
      text-decoration: none;
      -webkit-tap-highlight-color: transparent;
      transition: color 0.2s ease, background-color 0.2s ease,
        transform 0.15s ease;

      &:active {
        transform: scale(0.92);
      }

      .icon-box {
        font-size: 2.05rem;
        line-height: 1;
        display: grid;
        place-items: center;
        transition: transform 0.2s ease;
      }

      .label {
        font-family: ${({ theme }) => theme.fonts.heading};
        font-size: 1.1rem;
        font-weight: 600;
        letter-spacing: 0.01em;
        line-height: 1;
      }

      &.active {
        color: ${({ theme }) => theme.colors.primary};
        background: #f0f9ff;

        &::before {
          content: "";
          position: absolute;
          top: 0.35rem;
          width: 2rem;
          height: 0.3rem;
          border-radius: 999px;
          background: ${({ theme }) => theme.colors.gradient};
        }

        .icon-box {
          transform: translateY(-1px);
        }

        .label {
          font-weight: 700;
          color: ${({ theme }) => theme.colors.navy};
        }
      }
    }

    .cart-tab {
      &.active {
        background: transparent;

        &::before {
          display: none;
        }
      }

      .cart-fab {
        position: relative;
        width: 4.8rem;
        height: 4.8rem;
        margin-top: -2.4rem;
        border-radius: 50%;
        background: ${({ theme }) => theme.colors.gradient};
        color: #ffffff;
        display: grid;
        place-items: center;
        font-size: 2.1rem;
        border: 4px solid #ffffff;
        box-shadow: 0 8px 20px rgba(14, 165, 233, 0.38);
        transition: transform 0.2s ease, box-shadow 0.2s ease;
      }

      &.active .cart-fab {
        background: ${({ theme }) => theme.colors.gradientNavy};
        box-shadow: 0 10px 24px rgba(11, 31, 58, 0.35);
      }

      &:active .cart-fab {
        transform: scale(0.92);
      }

      .badge {
        position: absolute;
        top: -0.35rem;
        right: -0.35rem;
        min-width: 2rem;
        height: 2rem;
        padding: 0 0.45rem;
        border-radius: 999px;
        background: #ef4444;
        color: #ffffff;
        font-size: 1.08rem;
        font-weight: 800;
        display: grid;
        place-items: center;
        border: 2px solid #ffffff;
      }

      .label {
        margin-top: 0.25rem;
        color: ${({ theme }) => theme.colors.navy};
        font-weight: 700;
      }
    }
  }

  /* Mobile Edge-to-Edge Dock: 300px - 699px */
  @media (max-width: 699px) {
    padding: 0;

    .tabs {
      max-width: 100%;
      height: calc(6.4rem + env(safe-area-inset-bottom));
      padding: 0.5rem 0.6rem max(0.6rem, env(safe-area-inset-bottom));
      border-radius: 2rem 2rem 0 0;
      border-left: none;
      border-right: none;
      border-bottom: none;
      box-shadow: 0 -8px 28px rgba(11, 31, 58, 0.1);
    }

    .tab-item {
      border-radius: 1.2rem;

      .icon-box {
        font-size: 2rem;
      }

      .label {
        font-size: 1.08rem;
      }
    }

    .cart-tab .cart-fab {
      width: 4.6rem;
      height: 4.6rem;
      margin-top: -2.2rem;
      font-size: 2rem;
    }
  }

  /* Ultra-narrow screens: 300px - 360px */
  @media (max-width: 360px) {
    .tab-item .label {
      font-size: 0.98rem;
    }
  }
`;

export default MobileBottomNav;
