import React from "react";
import { NavLink } from "react-router-dom";
import styled from "styled-components";
import { FiArrowRight } from "react-icons/fi";
import { useProductContext } from "../context/productcontex";

const CATEGORY_META = [
  {
    key: "Beauty",
    title: "Beauty",
    subtitle: "Skincare, fragrances & daily glow essentials",
    accent: "#E11D48",
    bg: "linear-gradient(135deg, #FFF1F2 0%, #FFE4E6 100%)",
    border: "#FECDD3",
    pillBg: "#FFFFFF",
  },
  {
    key: "Accessories",
    title: "Accessories",
    subtitle: "Watches, bags, sunglasses & timeless jewellery",
    accent: "#0284C7",
    bg: "linear-gradient(135deg, #F0F9FF 0%, #E0F2FE 100%)",
    border: "#BAE6FD",
    pillBg: "#FFFFFF",
  },
  {
    key: "Clothes",
    title: "Clothes",
    subtitle: "Modern shirts, dresses & effortless everyday wear",
    accent: "#059669",
    bg: "linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 100%)",
    border: "#A7F3D0",
    pillBg: "#FFFFFF",
  },
];

const CategoryShowcase = () => {
  const { products } = useProductContext();

  return (
    <Wrapper>
      <div className="container">
        <div className="head-row">
          <div>
            <span className="intro-data">Shop By Department</span>
            <h2 className="common-heading">Three Signature Collections</h2>
          </div>
          <p className="head-sub">
            Carefully curated essentials across Beauty, Accessories & Clothes.
          </p>
        </div>

        <div className="cat-grid">
          {CATEGORY_META.map((meta) => {
            const matching = products.filter((p) => p.category === meta.key);
            const cover = matching[0]?.image || "";

            return (
              <CategoryCard
                key={meta.key}
                to={`/products?category=${encodeURIComponent(meta.key)}`}
                $bg={meta.bg}
                $border={meta.border}
                $accent={meta.accent}
              >
                <div className="cat-copy">
                  <span className="count-pill">
                    {matching.length > 0 ? `${matching.length} Products` : "Curated"}
                  </span>
                  <h3>{meta.title}</h3>
                  <p>{meta.subtitle}</p>
                  <span className="explore-row">
                    Explore {meta.title} <FiArrowRight />
                  </span>
                </div>

                <div className="cat-media">
                  {cover ? (
                    <img src={cover} alt={meta.title} loading="lazy" />
                  ) : (
                    <div className="skeleton-box img-sk" />
                  )}
                </div>
              </CategoryCard>
            );
          })}
        </div>
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  padding: 6.4rem 0 2rem;
  background: #ffffff;
  border-top: 1px solid #f1f5f9;

  .head-row {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 2rem;
    flex-wrap: wrap;
    margin-bottom: 3.6rem;
  }

  .head-sub {
    max-width: 40rem;
    margin: 0;
    color: ${({ theme }) => theme.colors.muted};
    font-size: 1.55rem;
  }

  .cat-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 2.4rem;
  }

  @media (max-width: 1023px) {
    padding: 5rem 0 1.6rem;

    .cat-grid {
      grid-template-columns: 1fr;
      gap: 1.8rem;
    }
  }

  @media (max-width: 699px) {
    padding: 4rem 0 1rem;

    .head-row {
      margin-bottom: 2.4rem;
    }
  }
`;

const CategoryCard = styled(NavLink)`
  position: relative;
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  align-items: center;
  gap: 1.6rem;
  padding: 2.8rem;
  border-radius: 2.4rem;
  background: ${({ $bg }) => $bg};
  border: 1px solid ${({ $border }) => $border};
  text-decoration: none;
  overflow: hidden;
  transition: transform 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 18px 36px rgba(11, 31, 58, 0.1);

    .cat-media img {
      transform: scale(1.08);
    }

    .explore-row {
      gap: 1rem;
    }
  }

  .cat-copy {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
    z-index: 1;
  }

  .count-pill {
    font-size: 1.18rem;
    font-weight: 700;
    color: ${({ $accent }) => $accent};
    background: rgba(255, 255, 255, 0.9);
    border: 1px solid ${({ $border }) => $border};
    padding: 0.4rem 1.1rem;
    border-radius: 999px;
  }

  h3 {
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 2.6rem;
    font-weight: 800;
    color: ${({ theme }) => theme.colors.navy};
    line-height: 1.15;
  }

  p {
    font-size: 1.42rem;
    color: #475569;
    line-height: 1.5;
    margin: 0;
  }

  .explore-row {
    margin-top: 0.8rem;
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 1.4rem;
    font-weight: 700;
    color: ${({ $accent }) => $accent};
    transition: gap 0.2s ease;
  }

  .cat-media {
    height: 17rem;
    background: rgba(255, 255, 255, 0.72);
    border-radius: 1.8rem;
    padding: 1.2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    box-shadow: 0 8px 20px rgba(15, 23, 42, 0.06);

    img {
      max-width: 100%;
      max-height: 100%;
      object-fit: contain;
      transition: transform 0.35s ease;
    }

    .img-sk {
      width: 100%;
      height: 100%;
    }
  }

  @media (max-width: 699px) {
    padding: 2.2rem;
    grid-template-columns: 1fr 12rem;

    h3 {
      font-size: 2.2rem;
    }

    .cat-media {
      height: 13rem;
    }
  }
`;

export default CategoryShowcase;
