import React from "react";
import styled from "styled-components";
import { FaMinus, FaPlus } from "react-icons/fa";

const CartAmountToggle = ({ amount, setIncrease, setDecrease }) => {
  return (
    <ToggleBox>
      <button type="button" onClick={setDecrease} aria-label="Decrease quantity">
        <FaMinus />
      </button>
      <span className="qty-val">{amount}</span>
      <button type="button" onClick={setIncrease} aria-label="Increase quantity">
        <FaPlus />
      </button>
    </ToggleBox>
  );
};

const ToggleBox = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.4rem;
  background: #f8fafc;
  border: 1.5px solid #e2e8f0;
  border-radius: 1.2rem;
  padding: 0.4rem;
  min-width: 12.6rem;

  button {
    width: 3.6rem;
    height: 3.6rem;
    border: none;
    border-radius: 0.9rem;
    background: #ffffff;
    color: ${({ theme }) => theme.colors.navy};
    display: grid;
    place-items: center;
    font-size: 1.25rem;
    cursor: pointer;
    box-shadow: 0 1px 3px rgba(15, 23, 42, 0.08);
    transition: all 0.2s ease;

    &:hover {
      background: ${({ theme }) => theme.colors.primary};
      color: #fff;
    }
  }

  .qty-val {
    min-width: 3.2rem;
    text-align: center;
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 1.6rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.navy};
  }
`;

export default CartAmountToggle;
