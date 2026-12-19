import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import styled from "styled-components";
import { FiArrowRight } from "react-icons/fi";
import { useProductContext } from "../context/productcontex";
import Product from "./Product";
import { Button } from "../styles/Button";

const TABS = ["All", "Beauty", "Accessories", "Clothes"];

const FeatureProduct = () => {
  const { isLoading, isError, products, featureProducts, getProducts } =
    useProductContext();
  const [activeTab, setActiveTab] = useState("All");

  const visibleProducts =
    activeTab === "All"
      ? featureProducts
      : products
          .filter((item) => item.category === activeTab)
          .sort((a, b) => (b.stars || 0) - (a.stars || 0))
          .slice(0, 6);

  return (
    <Wrapper>
      <div className="container">
        <div className="section-head">
          <div>
            <span className="intro-data">Curated Picks</span>
            <h2 className="common-heading">Featured Products</h2>
            <p className="section-sub">
              Handpicked bestsellers across Beauty, Accessories & Clothes.
            </p>
          </div>
          <NavLink
            to={
              activeTab === "All"
                ? "/products"
                : `/products?category=${encodeURIComponent(activeTab)}`
            }
            className="view-all-link"
          >
            <Button $variant="outline">
              View All {activeTab === "All" ? "" : activeTab} <FiArrowRight />
            </Button>
          </NavLink>
        </div>

        {/* Smart Category Filter Tabs */}
        <div className="tab-strip" role="tablist" aria-label="Filter featured products">
          {TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={activeTab === tab}
              className={activeTab === tab ? "tab-btn active" : "tab-btn"}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="products-grid">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="skeleton-card">
                <div className="skeleton-box sk-img" />
                <div className="skeleton-box sk-line sm" />
                <div className="skeleton-box sk-line lg" />
                <div className="skeleton-box sk-line md" />
              </div>
            ))}
          </div>
        ) : isError && visibleProducts.length === 0 ? (
          <div className="error-box">
            <h3>Couldn’t load products</h3>
            <p>Please check your internet connection and try again.</p>
            <Button onClick={getProducts}>Retry</Button>
          </div>
        ) : (
          <div className="products-grid">
            {visibleProducts.map((curElem) => (
              <Product key={curElem.id} {...curElem} />
            ))}
          </div>
        )}
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  padding: 6.4rem 0 7.2rem;
  background-color: ${({ theme }) => theme.colors.bg};

  .section-head {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 2.4rem;
    margin-bottom: 2.8rem;
    flex-wrap: wrap;
  }

  .section-sub {
    color: ${({ theme }) => theme.colors.muted};
    font-size: 1.55rem;
    margin: 0;
  }

  .tab-strip {
    display: inline-flex;
    align-items: center;
    gap: 0.8rem;
    flex-wrap: wrap;
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 999px;
    padding: 0.6rem;
    margin-bottom: 3.6rem;
    box-shadow: 0 2px 10px rgba(15, 23, 42, 0.04);
  }

  .tab-btn {
    border: none;
    background: transparent;
    color: ${({ theme }) => theme.colors.text};
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 1.42rem;
    font-weight: 700;
    padding: 0.9rem 2rem;
    border-radius: 999px;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover:not(.active) {
      background: #f1f5f9;
      color: ${({ theme }) => theme.colors.navy};
    }

    &.active {
      background: ${({ theme }) => theme.colors.navy};
      color: #ffffff;
      box-shadow: 0 4px 12px rgba(11, 31, 58, 0.2);
    }
  }

  .products-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 2.8rem;
  }

  .error-box {
    background: #ffffff;
    border: 1px dashed #cbd5e1;
    border-radius: 2rem;
    padding: 4.8rem 2.4rem;
    text-align: center;

    h3 {
      font-size: 2rem;
      color: ${({ theme }) => theme.colors.navy};
      margin-bottom: 0.8rem;
    }

    p {
      color: ${({ theme }) => theme.colors.muted};
      margin-bottom: 2rem;
    }
  }

  .skeleton-card {
    background: #fff;
    border: 1px solid #e2e8f0;
    border-radius: 2rem;
    padding: 1.8rem;
    display: flex;
    flex-direction: column;
    gap: 1.4rem;

    .sk-img {
      height: 20rem;
    }

    .sk-line {
      height: 1.6rem;
      border-radius: 0.6rem;

      &.sm {
        width: 35%;
      }
      &.lg {
        width: 85%;
        height: 2rem;
      }
      &.md {
        width: 50%;
        height: 2.4rem;
      }
    }
  }

  /* Tablet: 700px - 1023px */
  @media (max-width: 1023px) {
    padding: 5.2rem 0 5.6rem;

    .products-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 2.2rem;
    }
  }

  /* Mobile: 300px - 699px */
  @media (max-width: 699px) {
    padding: 4.2rem 0 4.8rem;

    .section-head {
      flex-direction: column;
      align-items: flex-start;
      margin-bottom: 2rem;
    }

    .view-all-link,
    .view-all-link button {
      width: 100%;
    }

    .tab-strip {
      width: 100%;
      border-radius: 1.6rem;
      justify-content: space-between;
      gap: 0.4rem;
      margin-bottom: 2.4rem;
    }

    .tab-btn {
      flex: 1;
      padding: 0.85rem 0.8rem;
      font-size: 1.28rem;
      text-align: center;
    }

    .products-grid {
      grid-template-columns: 1fr;
      gap: 1.8rem;
    }
  }
`;

export default FeatureProduct;
