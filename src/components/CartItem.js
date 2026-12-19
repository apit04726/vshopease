import React from "react";
import styled from "styled-components";
import { FiTrash2 } from "react-icons/fi";
import FormatPrice from "../Helpers/FormatPrice";
import CartAmountToggle from "./CartAmountToggle";
import { useCartContext } from "../context/cart_context";

const CartItem = ({ id, name, image, color, price, amount }) => {
  const { removeItem, setDecrease, setIncrease } = useCartContext();

  return (
    <Row>
      <div className="prod-cell">
        <div className="thumb">
          <img src={image} alt={name} />
        </div>
        <div className="prod-info">
          <h4>{name}</h4>
          <span className="color-meta">
            Color:
            <span className="color-dot" style={{ backgroundColor: color }} />
          </span>
          <span className="mobile-price">
            <FormatPrice price={price} /> each
          </span>
        </div>
      </div>

      <div className="price-cell desktop-col">
        <FormatPrice price={price} />
      </div>

      <div className="qty-cell">
        <CartAmountToggle
          amount={amount}
          setDecrease={() => setDecrease(id)}
          setIncrease={() => setIncrease(id)}
        />
      </div>

      <div className="subtotal-cell">
        <span className="sub-label">Subtotal</span>
        <FormatPrice price={price * amount} />
      </div>

      <div className="remove-cell">
        <button
          type="button"
          className="remove-btn"
          onClick={() => removeItem(id)}
          aria-label={`Remove ${name}`}
          title="Remove item"
        >
          <FiTrash2 />
        </button>
      </div>
    </Row>
  );
};

const Row = styled.div`
  display: grid;
  grid-template-columns: 2.2fr 1fr 1.2fr 1fr 4.4rem;
  gap: 1.6rem;
  align-items: center;
  padding: 2rem 2.4rem;
  border-bottom: 1px solid #f1f5f9;
  transition: background 0.2s ease;

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: #fcfdff;
  }

  .prod-cell {
    display: flex;
    align-items: center;
    gap: 1.6rem;
    min-width: 0;
  }

  .thumb {
    width: 7.2rem;
    height: 7.2rem;
    border-radius: 1.2rem;
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    padding: 0.8rem;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;

    img {
      max-width: 100%;
      max-height: 100%;
      object-fit: contain;
    }
  }

  .prod-info {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 0.4rem;

    h4 {
      font-size: 1.5rem;
      font-weight: 700;
      color: ${({ theme }) => theme.colors.navy};
      line-height: 1.35;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .color-meta {
      display: inline-flex;
      align-items: center;
      gap: 0.6rem;
      font-size: 1.25rem;
      color: ${({ theme }) => theme.colors.muted};
    }

    .color-dot {
      width: 1.3rem;
      height: 1.3rem;
      border-radius: 50%;
      border: 1.5px solid #cbd5e1;
      display: inline-block;
    }

    .mobile-price {
      display: none;
      font-size: 1.3rem;
      font-weight: 600;
      color: ${({ theme }) => theme.colors.primary};
    }
  }

  .price-cell {
    font-size: 1.5rem;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.text};
  }

  .subtotal-cell {
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 1.6rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.navy};

    .sub-label {
      display: none;
      font-size: 1.15rem;
      font-weight: 500;
      color: ${({ theme }) => theme.colors.muted};
      margin-right: 0.6rem;
    }
  }

  .remove-btn {
    width: 3.8rem;
    height: 3.8rem;
    border-radius: 1rem;
    border: 1px solid #fee2e2;
    background: #fef2f2;
    color: #ef4444;
    display: grid;
    place-items: center;
    font-size: 1.6rem;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
      background: #ef4444;
      color: #fff;
      border-color: #ef4444;
    }
  }

  @media (max-width: 699px) {
    grid-template-columns: 1fr auto;
    gap: 1.4rem;
    padding: 1.6rem;

    .prod-cell {
      grid-column: 1 / -1;
    }

    .desktop-col {
      display: none;
    }

    .prod-info .mobile-price {
      display: inline-block;
    }

    .qty-cell {
      grid-column: 1 / 2;
    }

    .remove-cell {
      grid-column: 2 / 3;
      justify-self: end;
    }

    .subtotal-cell {
      grid-column: 1 / -1;
      padding-top: 0.8rem;
      border-top: 1px dashed #e2e8f0;
      display: flex;
      justify-content: space-between;
      align-items: center;

      .sub-label {
        display: inline;
      }
    }
  }
`;

export default CartItem;
