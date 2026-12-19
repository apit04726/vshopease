import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import styled from "styled-components";
import { FiShoppingCart, FiUser, FiLogOut, FiLogIn } from "react-icons/fi";
import { CgMenuRight, CgClose } from "react-icons/cg";
import { useCartContext } from "../context/cart_context";

const Nav = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { total_item } = useCartContext();
  const navigate = useNavigate();

  const readAuth = () => {
    const token = !!localStorage.getItem("token");
    let user = null;
    try {
      const raw = localStorage.getItem("user");
      user = raw ? JSON.parse(raw) : null;
    } catch {
      user = null;
    }
    return { token, user };
  };

  const [auth, setAuth] = useState(readAuth);

  useEffect(() => {
    const syncAuth = () => setAuth(readAuth());
    window.addEventListener("storage", syncAuth);
    window.addEventListener("userChanged", syncAuth);
    return () => {
      window.removeEventListener("storage", syncAuth);
      window.removeEventListener("userChanged", syncAuth);
    };
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setAuth({ token: false, user: null });
    window.dispatchEvent(new Event("userChanged"));
    setMenuOpen(false);
    navigate("/login");
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <NavWrapper>
      {/* Desktop Links */}
      <ul className="nav-links">
        <li>
          <NavLink to="/" end className="nav-link">
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/products" className="nav-link">
            Products
          </NavLink>
        </li>
        <li>
          <NavLink to="/about" className="nav-link">
            About
          </NavLink>
        </li>
        <li>
          <NavLink to="/contact" className="nav-link">
            Contact
          </NavLink>
        </li>
      </ul>

      {/* Actions (always visible) */}
      <div className="nav-actions">
        <NavLink
          to="/cart"
          className="cart-btn"
          aria-label={`Cart with ${total_item} items`}
          onClick={closeMenu}
        >
          <FiShoppingCart className="cart-icon" />
          <span className="cart-badge">{total_item}</span>
        </NavLink>

        {!auth.token ? (
          <NavLink to="/login" className="login-pill desktop-only">
            <FiLogIn />
            <span>Login</span>
          </NavLink>
        ) : (
          <div className="user-pill desktop-only">
            <span className="user-avatar">
              <FiUser />
            </span>
            <span className="user-name">
              {auth.user?.name || auth.user?.email?.split("@")[0] || "Account"}
            </span>
            <button
              type="button"
              className="logout-icon-btn"
              onClick={handleLogout}
              title="Logout"
              aria-label="Logout"
            >
              <FiLogOut />
            </button>
          </div>
        )}

        <button
          type="button"
          className="hamburger-btn"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <CgClose /> : <CgMenuRight />}
        </button>
      </div>

      {/* Mobile / Tablet Slide-over Drawer */}
      <div
        className={`drawer-backdrop ${menuOpen ? "open" : ""}`}
        onClick={closeMenu}
        aria-hidden={!menuOpen}
      />
      <aside className={`mobile-drawer ${menuOpen ? "open" : ""}`}>
        <div className="drawer-header">
          <img
            src="/images/kv-logo.svg"
            alt="KV Shops"
            className="drawer-logo"
          />
          <button
            type="button"
            className="drawer-close"
            onClick={closeMenu}
            aria-label="Close navigation menu"
          >
            <CgClose />
          </button>
        </div>

        <ul className="drawer-links">
          <li>
            <NavLink to="/" end onClick={closeMenu}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/products" onClick={closeMenu}>
              Products
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" onClick={closeMenu}>
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" onClick={closeMenu}>
              Contact
            </NavLink>
          </li>
          <li>
            <NavLink to="/cart" onClick={closeMenu}>
              My Cart ({total_item})
            </NavLink>
          </li>
        </ul>

        <div className="drawer-footer">
          {!auth.token ? (
            <NavLink to="/login" className="drawer-login-btn" onClick={closeMenu}>
              <FiLogIn />
              <span>Login / Register</span>
            </NavLink>
          ) : (
            <div className="drawer-user-card">
              <div className="drawer-user-info">
                <span className="user-avatar">
                  <FiUser />
                </span>
                <div>
                  <p className="drawer-user-name">
                    {auth.user?.name || "Member"}
                  </p>
                  <p className="drawer-user-email">
                    {auth.user?.email || ""}
                  </p>
                </div>
              </div>
              <button
                type="button"
                className="drawer-logout-btn"
                onClick={handleLogout}
              >
                <FiLogOut />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </aside>
    </NavWrapper>
  );
};

const NavWrapper = styled.nav`
  display: flex;
  align-items: center;
  gap: 3.2rem;

  .nav-links {
    display: flex;
    align-items: center;
    gap: 0.6rem;
  }

  .nav-link {
    display: inline-flex;
    align-items: center;
    padding: 0.8rem 1.4rem;
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 1.48rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.text};
    border-radius: 1rem;
    position: relative;
    transition: color 0.2s ease, background-color 0.2s ease;

    &:hover {
      color: ${({ theme }) => theme.colors.navy};
      background-color: #f1f5f9;
    }

    &.active {
      color: ${({ theme }) => theme.colors.primary};
      background-color: #f0f9ff;
    }
  }

  .nav-actions {
    display: flex;
    align-items: center;
    gap: 1.2rem;
  }

  .cart-btn {
    position: relative;
    width: 4.4rem;
    height: 4.4rem;
    border-radius: 1.2rem;
    background: #f1f5f9;
    border: 1px solid #e2e8f0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: ${({ theme }) => theme.colors.navy};
    transition: all 0.2s ease;

    &:hover {
      background: #e0f2fe;
      border-color: #7dd3fc;
      color: ${({ theme }) => theme.colors.primary};
      transform: translateY(-1px);
    }

    .cart-icon {
      font-size: 2rem;
    }

    .cart-badge {
      position: absolute;
      top: -0.6rem;
      right: -0.6rem;
      min-width: 2.1rem;
      height: 2.1rem;
      padding: 0 0.5rem;
      border-radius: 999px;
      background: ${({ theme }) => theme.colors.gradient};
      color: #fff;
      font-size: 1.15rem;
      font-weight: 700;
      display: grid;
      place-items: center;
      border: 2px solid #fff;
      box-shadow: 0 2px 8px rgba(14, 165, 233, 0.35);
    }
  }

  .login-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.7rem;
    padding: 0 2rem;
    height: 4.4rem;
    border-radius: 1.2rem;
    background: ${({ theme }) => theme.colors.gradient};
    color: #fff;
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 1.45rem;
    font-weight: 700;
    box-shadow: 0 6px 16px rgba(14, 165, 233, 0.24);
    transition: transform 0.2s ease, box-shadow 0.2s ease;

    svg {
      font-size: 1.7rem;
    }

    &:hover {
      transform: translateY(-1px);
      box-shadow: 0 10px 22px rgba(14, 165, 233, 0.32);
    }
  }

  .user-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.8rem;
    height: 4.4rem;
    padding: 0.4rem 0.6rem 0.4rem 0.6rem;
    border-radius: 999px;
    background: #f8fafc;
    border: 1px solid #e2e8f0;
  }

  .user-avatar {
    width: 3.2rem;
    height: 3.2rem;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.gradient};
    color: #fff;
    display: grid;
    place-items: center;
    font-size: 1.5rem;
    flex-shrink: 0;
  }

  .user-name {
    font-size: 1.4rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.navy};
    max-width: 12rem;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    text-transform: capitalize;
  }

  .logout-icon-btn {
    width: 3.2rem;
    height: 3.2rem;
    border-radius: 50%;
    border: none;
    background: transparent;
    color: #64748b;
    display: grid;
    place-items: center;
    cursor: pointer;
    font-size: 1.6rem;
    transition: all 0.2s ease;

    &:hover {
      background: #fee2e2;
      color: #dc2626;
    }
  }

  .hamburger-btn {
    display: none;
    width: 4.4rem;
    height: 4.4rem;
    border-radius: 1.2rem;
    border: 1px solid #e2e8f0;
    background: #fff;
    color: ${({ theme }) => theme.colors.navy};
    font-size: 2.3rem;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
      background: #f1f5f9;
    }
  }

  .drawer-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(11, 31, 58, 0.45);
    backdrop-filter: blur(4px);
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.25s ease;
    z-index: 1090;

    &.open {
      opacity: 1;
      pointer-events: auto;
    }
  }

  .mobile-drawer {
    position: fixed;
    top: 0;
    right: 0;
    width: min(34rem, 86vw);
    height: 100vh;
    height: 100dvh;
    background: #fff;
    box-shadow: none;
    visibility: hidden;
    pointer-events: none;
    transform: translateX(100%);
    transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
      visibility 0.28s ease;
    z-index: 1100;
    display: flex;
    flex-direction: column;
    padding: 2rem;

    &.open {
      visibility: visible;
      pointer-events: auto;
      box-shadow: -12px 0 40px rgba(11, 31, 58, 0.16);
      transform: translateX(0);
    }
  }

  .drawer-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 1.6rem;
    border-bottom: 1px solid #e2e8f0;

    .drawer-logo {
      height: 3.8rem;
      width: auto;
    }

    .drawer-close {
      width: 4rem;
      height: 4rem;
      border-radius: 1rem;
      border: 1px solid #e2e8f0;
      background: #f8fafc;
      color: ${({ theme }) => theme.colors.navy};
      font-size: 2.2rem;
      display: grid;
      place-items: center;
      cursor: pointer;
    }
  }

  .drawer-links {
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    padding: 2rem 0;
    flex: 1;
    overflow-y: auto;

    a {
      display: flex;
      align-items: center;
      padding: 1.3rem 1.6rem;
      border-radius: 1.2rem;
      font-family: ${({ theme }) => theme.fonts.heading};
      font-size: 1.65rem;
      font-weight: 600;
      color: ${({ theme }) => theme.colors.heading};
      transition: background 0.2s ease, color 0.2s ease;

      &:hover {
        background: #f1f5f9;
      }

      &.active {
        background: #f0f9ff;
        color: ${({ theme }) => theme.colors.primary};
      }
    }
  }

  .drawer-footer {
    padding-top: 1.6rem;
    border-top: 1px solid #e2e8f0;
  }

  .drawer-login-btn {
    width: 100%;
    height: 4.8rem;
    border-radius: 1.2rem;
    background: ${({ theme }) => theme.colors.gradient};
    color: #fff;
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 1.5rem;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.8rem;
    box-shadow: 0 8px 20px rgba(14, 165, 233, 0.24);
  }

  .drawer-user-card {
    display: flex;
    flex-direction: column;
    gap: 1.2rem;
  }

  .drawer-user-info {
    display: flex;
    align-items: center;
    gap: 1.2rem;

    .drawer-user-name {
      font-size: 1.5rem;
      font-weight: 700;
      color: ${({ theme }) => theme.colors.navy};
      text-transform: capitalize;
    }

    .drawer-user-email {
      font-size: 1.25rem;
      color: ${({ theme }) => theme.colors.muted};
      word-break: break-all;
    }
  }

  .drawer-logout-btn {
    width: 100%;
    height: 4.4rem;
    border-radius: 1.2rem;
    border: 1.5px solid #fecaca;
    background: #fef2f2;
    color: #dc2626;
    font-size: 1.45rem;
    font-weight: 600;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.8rem;
    cursor: pointer;
  }

  @media (max-width: 1023px) {
    gap: 1rem;

    .nav-links,
    .desktop-only {
      display: none;
    }

    .hamburger-btn {
      display: inline-flex;
    }
  }
`;

export default Nav;
