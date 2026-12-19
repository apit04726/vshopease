import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import styled from "styled-components";
import { FiSliders, FiX } from "react-icons/fi";
import FilterSection from "./components/FilterSection";
import ProductList from "./components/ProductList";
import Sort from "./components/Sort";
import { useFilterContext } from "./context/filter_context";

const CATEGORY_TABS = ["all", "Beauty", "Accessories", "Clothes"];

const Products = () => {
  const [filterOpen, setFilterOpen] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    filters: { category },
    updateFilterValue,
    all_products,
  } = useFilterContext();

  const urlCat = searchParams.get("category");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // Sync URL query param (?category=Beauty|Accessories|Clothes) into filter state
  useEffect(() => {
    if (all_products.length > 0 && urlCat && CATEGORY_TABS.includes(urlCat)) {
      updateFilterValue({ target: { name: "category", value: urlCat } });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlCat, all_products.length]);

  useEffect(() => {
    if (filterOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [filterOpen]);

  const handleCategoryTab = (cat) => {
    updateFilterValue({ target: { name: "category", value: cat } });
    if (cat === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  return (
    <Wrapper>
      {/* Page Banner */}
      <div className="catalog-banner">
        <div className="container banner-inner">
          <div>
            <span className="intro-data">Curated Catalog</span>
            <h1>Beauty, Accessories &amp; Clothes</h1>
            <p>
              Explore handpicked essentials across our three signature
              departments.
            </p>
          </div>
          <button
            type="button"
            className="mobile-filter-trigger"
            onClick={() => setFilterOpen(true)}
          >
            <FiSliders />
            <span>Filters</span>
          </button>
        </div>

        {/* Smart 3-Category Pill Bar */}
        <div className="container">
          <div className="quick-cats" role="tablist" aria-label="Product categories">
            {CATEGORY_TABS.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                className={category === cat ? "qc-btn active" : "qc-btn"}
                onClick={() => handleCategoryTab(cat)}
              >
                {cat === "all" ? "All Collections" : cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Catalog Layout */}
      <div className="container catalog-grid">
        {/* Desktop Sidebar */}
        <aside className="filter-sidebar">
          <FilterSection />
        </aside>

        {/* Mobile / Tablet Slide-over Filter Drawer */}
        <div
          className={`filter-backdrop ${filterOpen ? "open" : ""}`}
          onClick={() => setFilterOpen(false)}
        />
        <aside className={`filter-drawer ${filterOpen ? "open" : ""}`}>
          <div className="drawer-top">
            <h3>Filters</h3>
            <button
              type="button"
              onClick={() => setFilterOpen(false)}
              aria-label="Close filters"
            >
              <FiX />
            </button>
          </div>
          <div className="drawer-scroll">
            <FilterSection />
          </div>
        </aside>

        {/* Products Area */}
        <section className="product-column">
          <Sort onOpenFilters={() => setFilterOpen(true)} />
          <ProductList />
        </section>
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  padding-bottom: 4rem;

  .catalog-banner {
    background: linear-gradient(135deg, #ffffff 0%, #f0f9ff 52%, #fff1f2 100%);
    border-bottom: 1px solid #e2e8f0;
    padding: 4.4rem 0 3.2rem;
    margin-bottom: 4rem;

    .banner-inner {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 2rem;
      flex-wrap: wrap;
      margin-bottom: 2.4rem;
    }

    h1 {
      font-size: clamp(2.8rem, 4vw, 4.2rem);
      color: ${({ theme }) => theme.colors.navy};
      margin-bottom: 0.8rem;
    }

    p {
      color: ${({ theme }) => theme.colors.muted};
      font-size: 1.55rem;
      margin: 0;
    }
  }

  .quick-cats {
    display: inline-flex;
    align-items: center;
    gap: 0.8rem;
    flex-wrap: wrap;
    background: rgba(255, 255, 255, 0.9);
    border: 1px solid #e2e8f0;
    border-radius: 999px;
    padding: 0.6rem;
    box-shadow: 0 4px 14px rgba(15, 23, 42, 0.04);
  }

  .qc-btn {
    border: none;
    background: transparent;
    color: ${({ theme }) => theme.colors.text};
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 1.4rem;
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
      box-shadow: 0 4px 12px rgba(11, 31, 58, 0.22);
    }
  }

  .mobile-filter-trigger {
    display: none;
    align-items: center;
    gap: 0.8rem;
    padding: 1.1rem 1.8rem;
    border-radius: 1.2rem;
    border: 1.5px solid #e2e8f0;
    background: #ffffff;
    color: ${({ theme }) => theme.colors.navy};
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 1.45rem;
    font-weight: 700;
    cursor: pointer;
    box-shadow: 0 4px 12px rgba(15, 23, 42, 0.05);
  }

  .catalog-grid {
    display: grid;
    grid-template-columns: 28rem minmax(0, 1fr);
    gap: 3.2rem;
    align-items: start;
  }

  .filter-sidebar {
    position: sticky;
    top: 9.6rem;
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 2rem;
    padding: 2.4rem;
    box-shadow: 0 4px 16px rgba(15, 23, 42, 0.04);
  }

  .filter-backdrop,
  .filter-drawer {
    display: none;
  }

  .product-column {
    min-width: 0;
  }

  /* Tablet & Mobile: <= 1023px */
  @media (max-width: 1023px) {
    .catalog-banner {
      padding: 3.2rem 0 2.4rem;
      margin-bottom: 2.8rem;
    }

    .mobile-filter-trigger {
      display: inline-flex;
    }

    .catalog-grid {
      grid-template-columns: 1fr;
      gap: 2rem;
    }

    .filter-sidebar {
      display: none;
    }

    .filter-backdrop {
      display: block;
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

    .filter-drawer {
      display: flex;
      flex-direction: column;
      position: fixed;
      top: 0;
      left: 0;
      width: min(34rem, 88vw);
      height: 100vh;
      height: 100dvh;
      background: #ffffff;
      box-shadow: none;
      visibility: hidden;
      pointer-events: none;
      transform: translateX(-100%);
      transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
        visibility 0.28s ease;
      z-index: 1100;
      padding: 2rem;

      &.open {
        visibility: visible;
        pointer-events: auto;
        box-shadow: 12px 0 40px rgba(11, 31, 58, 0.16);
        transform: translateX(0);
      }

      .drawer-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-bottom: 1.4rem;
        border-bottom: 1px solid #e2e8f0;
        margin-bottom: 1.6rem;

        h3 {
          font-size: 1.9rem;
          font-weight: 800;
          color: ${({ theme }) => theme.colors.navy};
        }

        button {
          width: 3.8rem;
          height: 3.8rem;
          border-radius: 1rem;
          border: 1px solid #e2e8f0;
          background: #f8fafc;
          color: ${({ theme }) => theme.colors.navy};
          font-size: 2rem;
          display: grid;
          place-items: center;
          cursor: pointer;
        }
      }

      .drawer-scroll {
        flex: 1;
        overflow-y: auto;
        padding-right: 0.4rem;
      }
    }
  }

  @media (max-width: 699px) {
    .quick-cats {
      width: 100%;
      border-radius: 1.6rem;
      gap: 0.5rem;
    }

    .qc-btn {
      flex: 1 1 calc(50% - 0.5rem);
      padding: 0.85rem 1rem;
      font-size: 1.3rem;
      text-align: center;
    }
  }
`;

export default Products;
