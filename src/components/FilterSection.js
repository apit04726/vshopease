import styled from "styled-components";
import { useFilterContext } from "../context/filter_context";
import { FaCheck } from "react-icons/fa";
import { FiSearch, FiRotateCcw } from "react-icons/fi";
import FormatPrice from "../Helpers/FormatPrice";
import { Button } from "../styles/Button";

const FilterSection = () => {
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

  return (
    <Wrapper>
      {/* Search */}
      <div className="filter-group">
        <form onSubmit={(e) => e.preventDefault()} className="search-wrap">
          <FiSearch className="search-icon" />
          <input
            type="text"
            name="text"
            placeholder="Search products..."
            value={text}
            onChange={updateFilterValue}
            aria-label="Search products"
          />
        </form>
      </div>

      {/* Category */}
      <div className="filter-group">
        <h3>Category</h3>
        <div className="category-list">
          {categoryData.map((curElem, index) => (
            <button
              key={index}
              type="button"
              name="category"
              value={curElem}
              className={curElem === category ? "cat-btn active" : "cat-btn"}
              onClick={updateFilterValue}
            >
              {curElem}
            </button>
          ))}
        </div>
      </div>

      {/* Brand / Company */}
      <div className="filter-group">
        <h3>Department</h3>
        <select
          name="company"
          id="company"
          value={company}
          className="filter-select"
          onChange={updateFilterValue}
        >
          {companyData.map((curElem, index) => (
            <option key={index} value={curElem}>
              {curElem}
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
      </div>

      {/* Clear */}
      <div className="filter-group">
        <Button $variant="danger" className="clear-btn" onClick={clearFilters}>
          <FiRotateCcw />
          Clear Filters
        </Button>
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2.4rem;

  .filter-group {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    padding-bottom: 2rem;
    border-bottom: 1px solid #f1f5f9;

    &:last-child {
      border-bottom: none;
      padding-bottom: 0;
    }

    h3 {
      font-family: ${({ theme }) => theme.fonts.heading};
      font-size: 1.45rem;
      font-weight: 700;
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
      padding: 1.1rem 1.4rem 1.1rem 4rem;
      font-size: 1.45rem;
      border-radius: 1.1rem;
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
    padding: 0.85rem 1.2rem;
    border-radius: 0.9rem;
    font-size: 1.45rem;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.text};
    text-transform: capitalize;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
      background: #f1f5f9;
      color: ${({ theme }) => theme.colors.navy};
    }

    &.active {
      background: #f0f9ff;
      color: ${({ theme }) => theme.colors.primary};
      font-weight: 700;
    }
  }

  .filter-select {
    width: 100%;
    padding: 1.05rem 1.4rem;
    border-radius: 1.1rem;
    background: #f8fafc;
    border: 1.5px solid #e2e8f0;
    font-size: 1.45rem;
    text-transform: capitalize;
    cursor: pointer;
  }

  .color-swatches {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.9rem;
  }

  .all-color {
    padding: 0.45rem 1.1rem;
    border-radius: 999px;
    border: 1.5px solid #e2e8f0;
    background: #f8fafc;
    font-size: 1.3rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.text};
    cursor: pointer;

    &.active {
      background: ${({ theme }) => theme.colors.navy};
      color: #fff;
      border-color: ${({ theme }) => theme.colors.navy};
    }
  }

  .swatch {
    width: 2.6rem;
    height: 2.6rem;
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
      font-size: 1.1rem;
      color: #fff;
      filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.45));
    }
  }

  .price-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;

    .price-val {
      font-family: ${({ theme }) => theme.fonts.heading};
      font-size: 1.45rem;
      font-weight: 700;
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
    height: 0.6rem;
  }

  .clear-btn {
    width: 100%;
  }
`;

export default FilterSection;
