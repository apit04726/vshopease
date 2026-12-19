import React from "react";
import styled from "styled-components";
import { NavLink } from "react-router-dom";
import { FiHome, FiShoppingBag } from "react-icons/fi";
import { Button } from "./styles/Button";

const ErrorPage = () => {
  return (
    <Wrapper>
      <div className="container">
        <div className="error-card">
          <div className="code">404</div>
          <h1>Oops! Page Not Found</h1>
          <p>
            The page you are looking for doesn’t exist or may have been moved.
            Let’s get you back to shopping.
          </p>
          <div className="actions">
            <NavLink to="/">
              <Button>
                <FiHome /> Go Back Home
              </Button>
            </NavLink>
            <NavLink to="/products">
              <Button $variant="outline">
                <FiShoppingBag /> Browse Products
              </Button>
            </NavLink>
          </div>
        </div>
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  padding: 8rem 0 4rem;

  .error-card {
    max-width: 58rem;
    margin: 0 auto;
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 2.8rem;
    padding: 6rem 3.6rem;
    text-align: center;
    box-shadow: 0 12px 36px rgba(11, 31, 58, 0.06);
  }

  .code {
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: clamp(7rem, 14vw, 12rem);
    font-weight: 800;
    line-height: 1;
    letter-spacing: -0.04em;
    background: ${({ theme }) => theme.colors.gradient};
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    margin-bottom: 1.6rem;
  }

  h1 {
    font-size: clamp(2.4rem, 3.2vw, 3.2rem);
    color: ${({ theme }) => theme.colors.navy};
    margin-bottom: 1.2rem;
  }

  p {
    color: ${({ theme }) => theme.colors.muted};
    max-width: 44rem;
    margin: 0 auto 3.2rem;
    font-size: 1.55rem;
  }

  .actions {
    display: flex;
    justify-content: center;
    gap: 1.4rem;
    flex-wrap: wrap;
  }

  @media (max-width: 699px) {
    padding: 4.8rem 0 2.4rem;

    .error-card {
      padding: 4rem 2.2rem;
    }

    .actions {
      flex-direction: column;

      a,
      button {
        width: 100%;
      }
    }
  }
`;

export default ErrorPage;
