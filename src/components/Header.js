import React from "react";
import { NavLink } from "react-router-dom";
import styled from "styled-components";
import Nav from "./Nav";

const Header = () => {
  return (
    <MainHeader>
      <div className="header-inner">
        <NavLink to="/" className="brand-link" aria-label="KV Shops Home">
          <img
            src="/images/kv-logo.svg"
            alt="KV Shops logo"
            className="brand-logo"
          />
        </NavLink>
        <Nav />
      </div>
    </MainHeader>
  );
};

const MainHeader = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  width: 100%;
  border-bottom: 1px solid rgba(226, 232, 240, 0.9);
  box-shadow: 0 2px 16px rgba(11, 31, 58, 0.06);

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    background: rgba(255, 255, 255, 0.94);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
  }

  .header-inner {
    width: 100%;
    max-width: 132rem;
    margin: 0 auto;
    height: 7.6rem;
    padding: 0 3.2rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 2rem;
  }

  .brand-link {
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    transition: opacity 0.2s ease, transform 0.2s ease;

    &:hover {
      opacity: 0.9;
      transform: translateY(-1px);
    }
  }

  .brand-logo {
    height: 4.8rem;
    width: auto;
    object-fit: contain;
  }

  @media (max-width: 1023px) {
    .header-inner {
      height: 7rem;
      padding: 0 2.4rem;
    }

    .brand-logo {
      height: 4.6rem;
    }
  }

  @media (max-width: 699px) {
    .header-inner {
      height: 6.4rem;
      padding: 0 1.6rem;
    }

    .brand-logo {
      height: 4rem;
    }
  }
`;

export default Header;
