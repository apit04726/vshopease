import { useState } from "react";
import { toast } from "react-toastify";
import styled from "styled-components";
import { FaCheck } from "react-icons/fa";
import { FiShoppingCart } from "react-icons/fi";
import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";
import CartAmountToggle from "./CartAmountToggle";
import { Button } from "../styles/Button";
import { useCartContext } from "../context/cart_context";

const AddToCart = ({ product }) => {
  const { addToCart } = useCartContext();
  const navigate = useNavigate();
  const { id, colors = [], stock = 1 } = product;
  const [color, setColor] = useState(colors[0] || "#000000");
  const [amount, setAmount] = useState(1);

  const setDecrease = () => {
    setAmount((prev) => Math.max(prev - 1, 1));
  };

  const setIncrease = () => {
    setAmount((prev) => Math.min(prev + 1, stock));
  };

  const handleAddToCart = () => {
    if (!localStorage.getItem("token")) {
      toast.warn("Please login to add items to your cart!");
      setTimeout(() => navigate("/login"), 1200);
      return;
    }
    addToCart(id, color, amount, product);
    toast.success("Added to your cart!");
    navigate("/cart");
  };

  return (
    <Wrapper>
      <div className="option-row">
        <span className="opt-label">Select Color</span>
        <div className="swatches">
          {colors.map((curColor, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Select color ${curColor}`}
              style={{ backgroundColor: curColor }}
              className={color === curColor ? "swatch active" : "swatch"}
              onClick={() => setColor(curColor)}
            >
              {color === curColor && <FaCheck className="check-icon" />}
            </button>
          ))}
        </div>
      </div>

      <div className="action-row">
        <CartAmountToggle
          amount={amount}
          setDecrease={setDecrease}
          setIncrease={setIncrease}
        />

        <Button type="button" className="add-btn" onClick={handleAddToCart}>
          <FiShoppingCart />
          Add to Cart
        </Button>
      </div>
    </Wrapper>
  );
};

AddToCart.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.string.isRequired,
    colors: PropTypes.arrayOf(PropTypes.string).isRequired,
    stock: PropTypes.number.isRequired,
  }).isRequired,
};

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2.2rem;

  .option-row {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .opt-label {
    font-size: 1.35rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: ${({ theme }) => theme.colors.navy};
  }

  .swatches {
    display: flex;
    align-items: center;
    gap: 1rem;
    flex-wrap: wrap;
  }

  .swatch {
    width: 3.2rem;
    height: 3.2rem;
    border-radius: 50%;
    border: 2px solid #e2e8f0;
    display: grid;
    place-items: center;
    cursor: pointer;
    transition: transform 0.2s ease, box-shadow 0.2s ease;

    &:hover {
      transform: scale(1.08);
    }

    &.active {
      border-color: #fff;
      box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.primary};
    }

    .check-icon {
      font-size: 1.2rem;
      color: #fff;
      filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.45));
    }
  }

  .action-row {
    display: flex;
    align-items: center;
    gap: 1.6rem;
    flex-wrap: wrap;
  }

  .add-btn {
    flex: 1;
    min-width: 18rem;
    min-height: 5.2rem;
    font-size: 1.55rem;
  }

  @media (max-width: 699px) {
    .action-row {
      flex-direction: column;
      align-items: stretch;
    }

    .add-btn {
      width: 100%;
    }
  }
`;

export default AddToCart;
