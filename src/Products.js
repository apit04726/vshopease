import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import styled from "styled-components";
import { FiSliders, FiX, FiRotateCcw, FiCheck } from "react-icons/fi";
import FilterSection from "./components/FilterSection";
import ProductList from "./components/ProductList";
import Sort from "./components/Sort";
import FormatPrice from "./Helpers/FormatPrice";
import { useFilterContext } from "./context/filter_context";

const CATEGORY_TABS = ["all", "Beauty", "Accessories", "Clothes"];

const Products = () => {
  const [filterOpen, setFilterOpen] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    filters: { text, category, company, color, price, maxPrice },
    updateFilterValue,
    clearFilters,
    all_products,
    totalProducts,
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

  // Count & collect active filters for smart live chips
  const activeChips = [];
  if (category !== "all") {
    activeChips.push({
      key: "category",
      label: category,
      onRemove: () => handleCategoryTab("all"),
    });
  }
  if (company !== "all") {
    activeChips.push({
      key: "company",
      label: company,
      onRemove: () =>
        updateFilterValue({ target: { name: "company", value: "all" } }),
    });
  }
  if (color !== "all") {
    activeChips.push({
      key: "color",
      label: "Color",
      swatch: color,
      onRemove: () =>
        updateFilterValue({ target: { name: "color", value: "all" } }),
    });
  }
  if (text && text.trim()) {
    activeChips.push({
      key: "text",
      label: `"${text.trim()}"`,
      onRemove: () => updateFilterValue({ target: { name: "text", value: "" } }),
    });
  }
  if (maxPrice > 0 && Number(price) < Number(maxPrice)) {
    activeChips.push({
      key: "price",
      label: (
        <>
          Under <FormatPrice price={price} />
        </>
      ),
      onRemove: () =>
        updateFilterValue({ target: { name: "price", value: maxPrice } }),
    });
  }

  const activeCount = activeChips.length;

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
            {activeCount > 0 && (
              <span className="trigger-count">{activeCount}</span>
            )}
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
        {/* Desktop Sidebar (unchanged) */}
        <aside className="filter-sidebar">
          <FilterSection />
        </aside>

        {/* Mobile / Tablet App-Style Slide-Up BOTTOM SHEET Filter */}
        <div
          className={`filter-backdrop ${filterOpen ? "open" : ""}`}
          onClick={() => setFilterOpen(false)}
        />
        <aside
          className={`filter-sheet ${filterOpen ? "open" : ""}`}
          role="dialog"
          aria-modal="true"
          aria-label="Filter products"
        >
          <div className="sheet-handle-wrap" onClick={() => setFilterOpen(false)}>
            <span className="sheet-handle" />
          </div>

          <div className="sheet-header">
            <div className="title-row">
              <h3>Filters</h3>
              {activeCount > 0 && (
                <span className="active-pill">{activeCount} active</span>
              )}
            </div>
            <button
              type="button"
              className="close-btn"
              onClick={() => setFilterOpen(false)}
              aria-label="Close filters"
            >
              <FiX />
            </button>
          </div>

          <div className="sheet-body">
            <FilterSection hideClear compactMode />
          </div>

          {/* Sticky Thumb-Friendly Action Bar */}
          <div className="sheet-footer">
            <button
              type="button"
              className="sheet-reset-btn"
              onClick={clearFilters}
              disabled={activeCount === 0}
            >
              <FiRotateCcw />
              <span>Reset</span>
            </button>
            <button
              type="button"
              className="sheet-apply-btn"
              onClick={() => setFilterOpen(false)}
            >
              <FiCheck />
              <span>
                Show {totalProducts || 0} Product
                {totalProducts !== 1 ? "s" : ""}
              </span>
            </button>
          </div>
        </aside>

        {/* Products Area */}
        <section className="product-column">
          <Sort onOpenFilters={() => setFilterOpen(true)} />

          {/* Live Active Filter Pills Strip (1-tap dismiss) */}
          {activeChips.length > 0 && (
            <div className="active-chips-bar">
              {activeChips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  className="active-chip"
                  onClick={chip.onRemove}
                >
                  {chip.swatch && (
                    <span
                      className="chip-dot"
                      style={{ backgroundColor: chip.swatch }}
                    />
                  )}
                  <span>{chip.label}</span>
                  <FiX className="chip-x" />
                </button>
              ))}
              {activeChips.length > 1 && (
                <button
                  type="button"
                  className="clear-all-chip"
                  onClick={clearFilters}
                >
                  Clear all
                </button>
              )}
            </div>
          )}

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
    border-radius: 999px;
    border: 1.5px solid #e2e8f0;
    background: #ffffff;
    color: ${({ theme }) => theme.colors.navy};
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 1.45rem;
    font-weight: 700;
    cursor: pointer;
    box-shadow: 0 6px 16px rgba(11, 31, 58, 0.08);

    .trigger-count {
      min-width: 2.2rem;
      height: 2.2rem;
      padding: 0 0.6rem;
      border-radius: 999px;
      background: ${({ theme }) => theme.colors.gradient};
      color: #ffffff;
      font-size: 1.15rem;
      font-weight: 800;
      display: grid;
      place-items: center;
    }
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
  .filter-sheet {
    display: none;
  }

  .product-column {
    min-width: 0;
  }

  /* Active filter chips strip */
  .active-chips-bar {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.8rem;
    margin-bottom: 2rem;
  }

  .active-chip {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    padding: 0.65rem 1.2rem;
    border-radius: 999px;
    border: 1px solid #bae6fd;
    background: #f0f9ff;
    color: ${({ theme }) => theme.colors.navy};
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 1.28rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
      background: #e0f2fe;
    }

    .chip-dot {
      width: 1.2rem;
      height: 1.2rem;
      border-radius: 50%;
      border: 1.5px solid #fff;
      box-shadow: 0 0 0 1px rgba(15, 23, 42, 0.2);
    }

    .chip-x {
      font-size: 1.4rem;
      color: #64748b;
    }
  }

  .clear-all-chip {
    border: none;
    background: transparent;
    color: #ef4444;
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 1.3rem;
    font-weight: 700;
    padding: 0.6rem 0.8rem;
    cursor: pointer;
    text-decoration: underline;
  }

  /* Tablet & Mobile ONLY (<= 1023px): Native-App Bottom Sheet Filter */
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
      background: rgba(11, 31, 58, 0.5);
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

    .filter-sheet {
      display: flex;
      flex-direction: column;
      position: fixed;
      left: 0;
      right: 0;
      bottom: 0;
      max-width: 64rem;
      margin: 0 auto;
      max-height: 86vh;
      max-height: 86dvh;
      background: #ffffff;
      border-radius: 2.8rem 2.8rem 0 0;
      box-shadow: none;
      visibility: hidden;
      pointer-events: none;
      transform: translateY(100%);
      transition: transform 0.34s cubic-bezier(0.22, 1, 0.36, 1),
        visibility 0.34s ease;
      z-index: 1150;
      overflow: hidden;

      &.open {
        visibility: visible;
        pointer-events: auto;
        box-shadow: 0 -16px 48px rgba(11, 31, 58, 0.22);
        transform: translateY(0);
      }
    }

    .sheet-handle-wrap {
      padding: 1.2rem 0 0.4rem;
      display: flex;
      justify-content: center;
      cursor: pointer;
    }

    .sheet-handle {
      width: 4.4rem;
      height: 0.45rem;
      border-radius: 999px;
      background: #cbd5e1;
    }

    .sheet-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.8rem 2.2rem 1.6rem;
      border-bottom: 1px solid #f1f5f9;

      .title-row {
        display: flex;
        align-items: center;
        gap: 1rem;
      }

      h3 {
        font-size: 2rem;
        font-weight: 800;
        color: ${({ theme }) => theme.colors.navy};
      }

      .active-pill {
        background: #ecfdf5;
        color: #059669;
        border: 1px solid #a7f3d0;
        font-size: 1.15rem;
        font-weight: 700;
        padding: 0.3rem 0.95rem;
        border-radius: 999px;
      }

      .close-btn {
        width: 3.8rem;
        height: 3.8rem;
        border-radius: 50%;
        border: 1px solid #e2e8f0;
        background: #f8fafc;
        color: ${({ theme }) => theme.colors.navy};
        font-size: 2rem;
        display: grid;
        place-items: center;
        cursor: pointer;
      }
    }

    .sheet-body {
      flex: 1;
      overflow-y: auto;
      overscroll-behavior: contain;
      padding: 2rem 2.2rem;
      -webkit-overflow-scrolling: touch;
    }

    .sheet-footer {
      display: grid;
      grid-template-columns: 0.42fr 1fr;
      gap: 1.2rem;
      padding: 1.4rem 2.2rem max(1.6rem, env(safe-area-inset-bottom));
      background: #ffffff;
      border-top: 1px solid #e2e8f0;
      box-shadow: 0 -6px 20px rgba(15, 23, 42, 0.05);
    }

    .sheet-reset-btn {
      height: 5rem;
      border-radius: 1.4rem;
      border: 1.5px solid #fecaca;
      background: #fef2f2;
      color: #dc2626;
      font-family: ${({ theme }) => theme.fonts.heading};
      font-size: 1.45rem;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.7rem;
      cursor: pointer;

      &:disabled {
        opacity: 0.45;
        border-color: #e2e8f0;
        background: #f8fafc;
        color: #94a3b8;
        cursor: not-allowed;
      }
    }

    .sheet-apply-btn {
      height: 5rem;
      border: none;
      border-radius: 1.4rem;
      background: ${({ theme }) => theme.colors.gradient};
      color: #ffffff;
      font-family: ${({ theme }) => theme.fonts.heading};
      font-size: 1.5rem;
      font-weight: 800;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.8rem;
      cursor: pointer;
      box-shadow: 0 10px 24px rgba(14, 165, 233, 0.28);

      &:active {
        transform: scale(0.98);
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
