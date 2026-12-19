import React from "react";
import styled from "styled-components";
import { BsFillGridFill, BsList } from "react-icons/bs";
import { FiSliders } from "react-icons/fi";
import { useFilterContext } from "../context/filter_context";

const Sort = ({ onOpenFilters }) => {
  const {
    totalProducts,
    grid_view,
    setGridView,
    setListView,
    sorting,
    sorting_value,
  } = useFilterContext();

  return (
    <Wrapper>
      <div className="left-controls">
        <div className="view-toggle" role="group" aria-label="View mode">
          <button
            type="button"
            className={grid_view ? "active toggle-btn" : "toggle-btn"}
            onClick={setGridView}
            aria-label="Grid view"
          >
            <BsFillGridFill />
          </button>
          <button
            type="button"
            className={!grid_view ? "active toggle-btn" : "toggle-btn"}
            onClick={setListView}
            aria-label="List view"
          >
            <BsList />
          </button>
        </div>

        <p className="count-label">
          <strong>{totalProducts || 0}</strong> Product
          {totalProducts !== 1 ? "s" : ""} Available
        </p>
      </div>

      <div className="right-controls">
        {onOpenFilters && (
          <button
            type="button"
            className="filter-chip"
            onClick={onOpenFilters}
          >
            <FiSliders />
            <span>Filter</span>
          </button>
        )}

        <select
          name="sort"
          id="sort"
          value={sorting_value}
          className="sort-select"
          onChange={sorting}
          aria-label="Sort products"
        >
          <option value="lowest">Price: Low to High</option>
          <option value="highest">Price: High to Low</option>
          <option value="a-z">Name: A to Z</option>
          <option value="z-a">Name: Z to A</option>
        </select>
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1.6rem;
  flex-wrap: wrap;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 1.6rem;
  padding: 1.4rem 2rem;
  margin-bottom: 2.8rem;
  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.03);

  .left-controls,
  .right-controls {
    display: flex;
    align-items: center;
    gap: 1.6rem;
  }

  .view-toggle {
    display: inline-flex;
    background: #f1f5f9;
    padding: 0.4rem;
    border-radius: 1rem;
    gap: 0.3rem;
  }

  .toggle-btn {
    width: 3.6rem;
    height: 3.6rem;
    border: none;
    border-radius: 0.8rem;
    background: transparent;
    color: #64748b;
    display: grid;
    place-items: center;
    font-size: 1.7rem;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
      color: ${({ theme }) => theme.colors.navy};
    }

    &.active {
      background: #ffffff;
      color: ${({ theme }) => theme.colors.primary};
      box-shadow: 0 2px 6px rgba(15, 23, 42, 0.08);
    }
  }

  .count-label {
    font-size: 1.45rem;
    color: ${({ theme }) => theme.colors.muted};
    margin: 0;

    strong {
      color: ${({ theme }) => theme.colors.navy};
      font-weight: 700;
    }
  }

  .filter-chip {
    display: none;
    align-items: center;
    gap: 0.6rem;
    padding: 0.9rem 1.4rem;
    border-radius: 1rem;
    border: 1.5px solid #e2e8f0;
    background: #f8fafc;
    color: ${({ theme }) => theme.colors.navy};
    font-size: 1.35rem;
    font-weight: 600;
    cursor: pointer;
  }

  .sort-select {
    min-width: 19rem;
    padding: 0.95rem 1.4rem;
    border-radius: 1rem;
    border: 1.5px solid #e2e8f0;
    background: #f8fafc;
    font-size: 1.4rem;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.navy};
    cursor: pointer;
  }

  @media (max-width: 1023px) {
    .filter-chip {
      display: inline-flex;
    }
  }

  @media (max-width: 699px) {
    padding: 1.2rem 1.4rem;

    .left-controls {
      width: 100%;
      justify-content: space-between;
    }

    .right-controls {
      width: 100%;
      justify-content: space-between;
      gap: 1rem;
    }

    .sort-select {
      flex: 1;
      min-width: 0;
    }
  }
`;

export default Sort;
