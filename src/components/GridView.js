import React from "react";
import styled from "styled-components";
import Product from "./Product";

const GridView = ({ products }) => {
  if (!products || products.length === 0) {
    return (
      <EmptyState>
        <h3>No products match your filters</h3>
        <p>Try clearing some filters or searching with a different keyword.</p>
      </EmptyState>
    );
  }

  return (
    <Wrapper>
      <div className="products-grid">
        {products.map((curElem) => (
          <Product key={curElem.id} {...curElem} />
        ))}
      </div>
    </Wrapper>
  );
};

const EmptyState = styled.div`
  background: #ffffff;
  border: 1px dashed #cbd5e1;
  border-radius: 2rem;
  padding: 6rem 2.4rem;
  text-align: center;

  h3 {
    font-size: 2rem;
    color: ${({ theme }) => theme.colors.navy};
    margin-bottom: 0.8rem;
  }

  p {
    color: ${({ theme }) => theme.colors.muted};
    margin: 0;
  }
`;

const Wrapper = styled.div`
  animation: vsFadeUp 0.4s ease both;

  .products-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 2.4rem;
  }

  @media (max-width: 1199px) {
    .products-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 2rem;
    }
  }

  @media (max-width: 699px) {
    .products-grid {
      grid-template-columns: 1fr;
      gap: 1.6rem;
    }
  }
`;

export default GridView;
