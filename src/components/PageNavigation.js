import React from "react";
import { NavLink } from "react-router-dom";
import styled from "styled-components";
import { FiChevronRight, FiHome } from "react-icons/fi";

const PageNavigation = ({ title }) => {
  return (
    <Wrapper>
      <div className="container crumb-row">
        <NavLink to="/" className="crumb-link">
          <FiHome /> Home
        </NavLink>
        <FiChevronRight className="sep" />
        <NavLink to="/products" className="crumb-link">
          Products
        </NavLink>
        <FiChevronRight className="sep" />
        <span className="current">{title}</span>
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.nav`
  background: #ffffff;
  border-bottom: 1px solid #e2e8f0;
  padding: 1.6rem 0;

  .crumb-row {
    display: flex;
    align-items: center;
    gap: 0.8rem;
    font-size: 1.4rem;
    flex-wrap: wrap;
  }

  .crumb-link {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    color: ${({ theme }) => theme.colors.muted};
    font-weight: 500;
    transition: color 0.2s ease;

    &:hover {
      color: ${({ theme }) => theme.colors.primary};
    }
  }

  .sep {
    color: #94a3b8;
    font-size: 1.5rem;
    flex-shrink: 0;
  }

  .current {
    color: ${({ theme }) => theme.colors.navy};
    font-weight: 600;
    max-width: 48rem;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  @media (max-width: 699px) {
    .current {
      max-width: 18rem;
    }
  }
`;

export default PageNavigation;
