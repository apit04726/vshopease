import styled from "styled-components";
import { useFilterContext } from "../context/filter_context";
import { FaCheck } from "react-icons/fa";
import { FiSearch, FiRotateCcw, FiStar, FiTag, FiWatch, FiGrid } from "react-icons/fi";
import FormatPrice from "../Helpers/FormatPrice";
import { Button } from "../styles/Button";

const CAT_ICONS = {
  all: FiGrid,
  Beauty: FiStar,
  Accessories: FiWatch,
  Clothes: FiTag,
};

const CAT_ACCENT = {
  all: { bg: "#F1F5F9", activeBg: "#0B1F3A", color: "#0B1F3A" },
  Beauty: { bg: "#FFF1F2", activeBg: "#E11D48", color: "#E11D48" },
  Accessories: { bg: "#F0F9FF", activeBg: "#0284C7", color: "#0284C7" },
  Clothes: { bg: "#ECFDF5", activeBg: "#059669", color: "#059669" },
};

const FilterSection = ({ hideClear = false, compactMode = false }) => {
  const {
    filters: { text, category, company, color, price, maxPrice, minPrice },
    updateFilterValue,
    all_products,
    clearFilters,
  } = useFilterContext();

  const getUniqueData = (data, attr) => {
    let newVal = data.map((curElem) => curElem[attr]);
    if (attr === "colors") {
      newVal = newVal.flat();
    }
    return ["all", ...new Set(newVal)];
  };

  const categoryData = getUniqueData(all_products, "category");
  const companyData = getUniqueData(all_products, "company");
  const colorsData = getUniqueData(all_products, "colors");

  const pricePresets =
    maxPrice > minPrice
      ? [
          { label: "Budget", val: Math.round(minPrice + (maxPrice - minPrice) * 0.1) },
          { label: "Mid", val: Math.round(minPrice + (maxPrice - minPrice) * 0.35) },
          { label: "Premium", val: Math.round(minPrice + (maxPrice - minPrice) * 0.65) },
          { label: "All", val: maxPrice },
        ]
      : [];

  return (
    <Wrapper $compact={compactMode}>
      {/* Search */}
      <div className="filter-group">
        <form onSubmit={(e) => e.preventDefault()} className="search-wrap">
          <FiSearch className="search-icon" />
          <input
            type="text"
            name="text"
            placeholder="Search beauty, watches, dresses..."
            value={text}
            onChange={updateFilterValue}
            aria-label="Search products"
          />
        </form>
      </div>

      {/* Category — Smart Chip Grid on mobile bottom sheet, clean list on desktop */}
      <div className="filter-group">
        <h3>Category</h3>
        <div className={compactMode ? "category-chips-grid" : "category-list"}>
          {categoryData.map((curElem, index) => {
            const Icon = CAT_ICONS[curElem] || FiGrid;
            const palette = CAT_ACCENT[curElem] || CAT_ACCENT.all;
            const isActive = curElem === category;

            if (compactMode) {
              return (
                <button
                  key={index}
                  type="button"
                  name="category"
                  value={curElem}
                  style={{
                    background: isActive ? palette.activeBg : palette.bg,
                    color: isActive ? "#FFFFFF" : palette.color,
                  }}
                  className={isActive ? "chip-card active" : "chip-card"}
                  onClick={updateFilterValue}
                >
                  <Icon className="chip-ico" />
                  <span>{curElem === "all" ? "All" : curElem}</span>
                </button>
              );
            }

            return (
              <button
                key={index}
                type="button"
                name="category"
                value={curElem}
                className={isActive ? "cat-btn active" : "cat-btn"}
                onClick={updateFilterValue}
              >
                <Icon className="list-ico" />
                <span>{curElem === "all" ? "All Collections" : curElem}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Brand / Company */}
      <div className="filter-group">
        <h3>Brand / Department</h3>
        <select
          name="company"
          id={compactMode ? "company-mobile" : "company"}
          value={company}
          className="filter-select"
          onChange={updateFilterValue}
        >
          {companyData.map((curElem, index) => (
            <option key={index} value={curElem}>
              {curElem === "all" ? "All Brands" : curElem}
            </option>
          ))}
        </select>
      </div>

      {/* Colors */}
      <div className="filter-group">
        <h3>Colors</h3>
        <div className="color-swatches">
          {colorsData.map((curColor, index) => {
            if (curColor === "all") {
              return (
                <button
                  key={index}
                  type="button"
                  value={curColor}
                  name="color"
                  className={color === "all" ? "all-color active" : "all-color"}
                  onClick={updateFilterValue}
                >
                  All
                </button>
              );
            }
            return (
              <button
                key={index}
                type="button"
                value={curColor}
                name="color"
                aria-label={`Color ${curColor}`}
                style={{ backgroundColor: curColor }}
                className={color === curColor ? "swatch active" : "swatch"}
                onClick={updateFilterValue}
              >
                {color === curColor && <FaCheck className="check-icon" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price */}
      <div className="filter-group">
        <div className="price-card">
          <div className="price-head">
            <h3>Max Price</h3>
            <span className="price-val">
              <FormatPrice price={price} />
            </span>
          </div>
          <input
            type="range"
            name="price"
            min={minPrice}
            max={maxPrice}
            value={price}
            onChange={updateFilterValue}
            className="price-range"
          />
          {compactMode && pricePresets.length > 0 && (
            <div className="price-presets">
              {pricePresets.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  name="price"
                  value={preset.val}
                  className={
                    Math.abs(Number(price) - preset.val) < 100
                      ? "preset-btn active"
                      : "preset-btn"
                  }
                  onClick={updateFilterValue}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Clear (desktop sidebar) */}
      {!hideClear && (
        <div className="filter-group">
          <Button $variant="danger" className="clear-btn" onClick={clearFilters}>
            <FiRotateCcw />
            Clear Filters
          </Button>
        </div>
      )}
    </Wrapper>
  );
};

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ $compact }) => ($compact ? "2rem" : "2.4rem")};

  .filter-group {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    padding-bottom: ${({ $compact }) => ($compact ? "1.8rem" : "2rem")};
    border-bottom: 1px solid #f1f5f9;

    &:last-child {
      border-bottom: none;
      padding-bottom: 0;
    }

    h3 {
      font-family: ${({ theme }) => theme.fonts.heading};
      font-size: 1.32rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: ${({ theme }) => theme.colors.navy};
    }
  }

  .search-wrap {
    position: relative;
    display: flex;
    align-items: center;

    .search-icon {
      position: absolute;
      left: 1.3rem;
      font-size: 1.7rem;
      color: #64748b;
      pointer-events: none;
    }

    input {
      width: 100%;
      padding: 1.15rem 1.4rem 1.15rem 4rem;
      font-size: 1.42rem;
      border-radius: 1.2rem;
      background: #f8fafc;
      border: 1.5px solid #e2e8f0;

      &:focus {
        background: #fff;
      }
    }
  }

  .category-list {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
  }

  .cat-btn {
    width: 100%;
    text-align: left;
    border: none;
    background: transparent;
    padding: 0.9rem 1.2rem;
    border-radius: 1rem;
    font-size: 1.45rem;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.text};
    text-transform: capitalize;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 0.9rem;
    transition: all 0.2s ease;

    .list-ico {
      font-size: 1.6rem;
      opacity: 0.75;
    }

    &:hover {
      background: #f1f5f9;
      color: ${({ theme }) => theme.colors.navy};
    }

    &.active {
      background: #f0f9ff;
      color: ${({ theme }) => theme.colors.primary};
      font-weight: 700;

      .list-ico {
        opacity: 1;
      }
    }
  }

  /* Unique 2x2 Visual Category Chips for Mobile Bottom Sheet */
  .category-chips-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
  }

  .chip-card {
    border: none;
    border-radius: 1.4rem;
    padding: 1.25rem 1.4rem;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.8rem;
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 1.42rem;
    font-weight: 700;
    cursor: pointer;
    transition: transform 0.15s ease, box-shadow 0.2s ease;

    .chip-ico {
      font-size: 1.7rem;
    }

    &:active {
      transform: scale(0.96);
    }

    &.active {
      box-shadow: 0 8px 18px rgba(11, 31, 58, 0.18);
    }
  }

  .filter-select {
    width: 100%;
    padding: 1.15rem 1.4rem;
    border-radius: 1.2rem;
    background: #f8fafc;
    border: 1.5px solid #e2e8f0;
    font-size: 1.45rem;
    font-weight: 500;
    text-transform: capitalize;
    cursor: pointer;
  }

  .color-swatches {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1rem;
  }

  .all-color {
    padding: 0.55rem 1.3rem;
    border-radius: 999px;
    border: 1.5px solid #e2e8f0;
    background: #f8fafc;
    font-size: 1.3rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.text};
    cursor: pointer;

    &.active {
      background: ${({ theme }) => theme.colors.navy};
      color: #fff;
      border-color: ${({ theme }) => theme.colors.navy};
    }
  }

  .swatch {
    width: 3rem;
    height: 3rem;
    border-radius: 50%;
    border: 2px solid #e2e8f0;
    display: grid;
    place-items: center;
    cursor: pointer;
    transition: transform 0.2s ease, box-shadow 0.2s ease;

    &:hover {
      transform: scale(1.1);
    }

    &.active {
      border-color: #fff;
      box-shadow: 0 0 0 2.5px ${({ theme }) => theme.colors.primary};
    }

    .check-icon {
      font-size: 1.15rem;
      color: #fff;
      filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.45));
    }
  }

  .price-card {
    background: ${({ $compact }) => ($compact ? "#F8FAFC" : "transparent")};
    border: ${({ $compact }) => ($compact ? "1px solid #E2E8F0" : "none")};
    border-radius: ${({ $compact }) => ($compact ? "1.6rem" : "0")};
    padding: ${({ $compact }) => ($compact ? "1.6rem" : "0")};
    display: flex;
    flex-direction: column;
    gap: 1.2rem;
  }

  .price-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;

    .price-val {
      font-family: ${({ theme }) => theme.fonts.heading};
      font-size: 1.5rem;
      font-weight: 800;
      color: ${({ theme }) => theme.colors.primary};
    }
  }

  .price-range {
    width: 100%;
    padding: 0;
    border: none;
    box-shadow: none;
    accent-color: ${({ theme }) => theme.colors.primary};
    cursor: pointer;
    height: 0.7rem;
  }

  .price-presets {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 0.7rem;
  }

  .preset-btn {
    border: 1.5px solid #e2e8f0;
    background: #ffffff;
    color: #475569;
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 1.2rem;
    font-weight: 700;
    padding: 0.7rem 0.4rem;
    border-radius: 1rem;
    cursor: pointer;
    transition: all 0.2s ease;

    &.active {
      background: ${({ theme }) => theme.colors.navy};
      color: #ffffff;
      border-color: ${({ theme }) => theme.colors.navy};
    }
  }

  .clear-btn {
    width: 100%;
  }
`;

export default FilterSection;
