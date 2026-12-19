import React from "react";
import { NavLink } from "react-router-dom";
import styled from "styled-components";
import { FiArrowUpRight, FiStar } from "react-icons/fi";
import FormatPrice from "../Helpers/FormatPrice";

const CATEGORY_THEME = {
  Beauty: { bg: "#FFF1F2", color: "#E11D48", border: "#FECDD3" },
  Accessories: { bg: "#E0F2FE", color: "#0284C7", border: "#BAE6FD" },
  Clothes: { bg: "#ECFDF5", color: "#059669", border: "#A7F3D0" },
};

const Product = ({
  id,
  name,
  image,
  price,
  category,
  subcategory,
  stars,
  discountPercentage = 0,
}) => {
  const catStyle = CATEGORY_THEME[category] || CATEGORY_THEME.Accessories;
  const discount = Math.round(Number(discountPercentage) || 0);

  return (
    <CardLink to={`/kvshops/${id}`}>
      <article className="product-card">
        <div className="media-box">
          {discount >= 10 && <span className="discount-chip">-{discount}%</span>}
          <span
            className="category-chip"
            style={{
              background: catStyle.bg,
              color: catStyle.color,
              borderColor: catStyle.border,
            }}
          >
            {category}
          </span>
          <img src={image} alt={name} loading="lazy" />
          <span className="view-chip" aria-hidden="true">
            View Details <FiArrowUpRight />
          </span>
        </div>

        <div className="card-body">
          <div className="meta-row">
            <span className="subcat-label">{subcategory || category}</span>
            {stars > 0 && (
              <span className="rating-pill">
                <FiStar className="star-icon" />
                {Number(stars).toFixed(1)}
              </span>
            )}
          </div>

          <h3 className="product-title">{name}</h3>

          <div className="card-footer">
            <p className="price-tag">
              <FormatPrice price={price} />
            </p>
            <span className="arrow-circle" aria-hidden="true">
              <FiArrowUpRight />
            </span>
          </div>
        </div>
      </article>
    </CardLink>
  );
};

const CardLink = styled(NavLink)`
  display: block;
  height: 100%;
  text-decoration: none;

  .product-card {
    height: 100%;
    display: flex;
    flex-direction: column;
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 2rem;
    overflow: hidden;
    box-shadow: 0 2px 10px rgba(15, 23, 42, 0.04);
    transition: transform 0.25s ease, box-shadow 0.25s ease,
      border-color 0.25s ease;

    &:hover {
      transform: translateY(-6px);
      border-color: #bae6fd;
      box-shadow: 0 18px 36px rgba(11, 31, 58, 0.1);

      .media-box img {
        transform: scale(1.07);
      }

      .view-chip {
        opacity: 1;
        transform: translate(-50%, 0);
      }

      .arrow-circle {
        background: ${({ theme }) => theme.colors.gradient};
        color: #fff;
        border-color: transparent;
      }
    }
  }

  .media-box {
    position: relative;
    height: 24rem;
    padding: 2.2rem;
    background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    border-bottom: 1px solid #f1f5f9;

    img {
      max-width: 88%;
      max-height: 100%;
      object-fit: contain;
      transition: transform 0.35s ease;
    }

    .discount-chip {
      position: absolute;
      top: 1.2rem;
      left: 1.2rem;
      background: #0b1f3a;
      color: #ffffff;
      font-size: 1.12rem;
      font-weight: 700;
      padding: 0.38rem 0.95rem;
      border-radius: 999px;
      z-index: 2;
    }

    .category-chip {
      position: absolute;
      top: 1.2rem;
      right: 1.2rem;
      border: 1px solid transparent;
      font-size: 1.12rem;
      font-weight: 700;
      padding: 0.38rem 1.05rem;
      border-radius: 999px;
      z-index: 2;
    }

    .view-chip {
      position: absolute;
      bottom: 1.2rem;
      left: 50%;
      transform: translate(-50%, 10px);
      opacity: 0;
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      padding: 0.6rem 1.4rem;
      border-radius: 999px;
      background: rgba(11, 31, 58, 0.92);
      color: #fff;
      font-size: 1.2rem;
      font-weight: 600;
      white-space: nowrap;
      transition: opacity 0.25s ease, transform 0.25s ease;
    }
  }

  .card-body {
    flex: 1;
    display: flex;
    flex-direction: column;
    padding: 1.8rem 2rem 2rem;
    gap: 1rem;
  }

  .meta-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.8rem;
  }

  .subcat-label {
    font-size: 1.15rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: ${({ theme }) => theme.colors.muted};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .rating-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-size: 1.2rem;
    font-weight: 700;
    color: #92400e;
    background: #fef3c7;
    padding: 0.25rem 0.75rem;
    border-radius: 999px;
    flex-shrink: 0;

    .star-icon {
      color: #f59e0b;
      fill: #f59e0b;
    }
  }

  .product-title {
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 1.6rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.heading};
    line-height: 1.4;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    min-height: 4.4rem;
  }

  .card-footer {
    margin-top: auto;
    padding-top: 1.2rem;
    border-top: 1px solid #f1f5f9;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
  }

  .price-tag {
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 2rem;
    font-weight: 800;
    color: ${({ theme }) => theme.colors.navy};
    margin: 0;
  }

  .arrow-circle {
    width: 3.6rem;
    height: 3.6rem;
    border-radius: 50%;
    border: 1px solid #e2e8f0;
    background: #f8fafc;
    color: ${({ theme }) => theme.colors.navy};
    display: grid;
    place-items: center;
    font-size: 1.7rem;
    transition: all 0.2s ease;
    flex-shrink: 0;
  }

  @media (max-width: 699px) {
    .media-box {
      height: 20rem;
      padding: 1.8rem;
    }

    .card-body {
      padding: 1.4rem 1.6rem 1.6rem;
    }

    .product-title {
      font-size: 1.5rem;
    }

    .price-tag {
      font-size: 1.8rem;
    }
  }
`;

export default Product;
