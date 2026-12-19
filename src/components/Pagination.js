import React from "react";
import styled from "styled-components";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages && page !== currentPage) {
      onPageChange(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else if (currentPage <= 3) {
      for (let i = 1; i <= 3; i++) pages.push(i);
      pages.push("ellipsis", totalPages);
    } else if (currentPage >= totalPages - 2) {
      pages.push(1, "ellipsis");
      for (let i = totalPages - 2; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1, "ellipsis", currentPage - 1, currentPage, currentPage + 1, "ellipsis", totalPages);
    }
    return pages;
  };

  if (totalPages <= 1) return null;

  return (
    <Wrapper>
      <div className="pagination-bar">
        <button
          type="button"
          className="nav-btn"
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="Previous page"
        >
          <FaChevronLeft />
        </button>

        <div className="pages">
          {getPageNumbers().map((page, index) =>
            page === "ellipsis" ? (
              <span key={`e-${index}`} className="ellipsis">
                …
              </span>
            ) : (
              <button
                key={page}
                type="button"
                className={currentPage === page ? "num-btn active" : "num-btn"}
                onClick={() => handlePageChange(page)}
                aria-current={currentPage === page ? "page" : undefined}
              >
                {page}
              </button>
            )
          )}
        </div>

        <button
          type="button"
          className="nav-btn"
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="Next page"
        >
          <FaChevronRight />
        </button>
      </div>
      <p className="page-meta">
        Page {currentPage} of {totalPages}
      </p>
    </Wrapper>
  );
};

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.2rem;
  padding: 4rem 0 2rem;

  .pagination-bar {
    display: inline-flex;
    align-items: center;
    gap: 0.8rem;
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 1.6rem;
    padding: 0.8rem;
    box-shadow: 0 4px 14px rgba(15, 23, 42, 0.04);
  }

  .pages {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .nav-btn,
  .num-btn {
    min-width: 4rem;
    height: 4rem;
    padding: 0 1rem;
    border-radius: 1.1rem;
    border: 1px solid transparent;
    background: transparent;
    color: ${({ theme }) => theme.colors.text};
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 1.45rem;
    font-weight: 600;
    display: grid;
    place-items: center;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover:not(:disabled):not(.active) {
      background: #f1f5f9;
      color: ${({ theme }) => theme.colors.navy};
    }

    &.active {
      background: ${({ theme }) => theme.colors.gradient};
      color: #fff;
      font-weight: 700;
      box-shadow: 0 6px 14px rgba(14, 165, 233, 0.28);
    }

    &:disabled {
      opacity: 0.35;
      cursor: not-allowed;
    }
  }

  .ellipsis {
    padding: 0 0.6rem;
    color: #94a3b8;
    font-size: 1.6rem;
  }

  .page-meta {
    font-size: 1.3rem;
    color: ${({ theme }) => theme.colors.muted};
    margin: 0;
  }

  @media (max-width: 699px) {
    .nav-btn,
    .num-btn {
      min-width: 3.4rem;
      height: 3.4rem;
      font-size: 1.35rem;
      border-radius: 0.9rem;
    }
  }
`;

export default Pagination;
