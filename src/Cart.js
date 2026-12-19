import { useEffect } from "react";
import styled from "styled-components";
import { NavLink } from "react-router-dom";
import { FiShoppingBag, FiArrowLeft, FiTrash2, FiLock, FiArrowRight } from "react-icons/fi";
import { useCartContext } from "./context/cart_context";
import CartItem from "./components/CartItem";
import { Button } from "./styles/Button";
import FormatPrice from "./Helpers/FormatPrice";

const Cart = () => {
  const { cart, clearCart, total_price, shipping_fee, total_item } =
    useCartContext();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }, []);

  if (cart.length === 0) {
    return (
      <EmptyState>
        <div className="container">
          <div className="empty-card">
            <div className="icon-circle">
              <FiShoppingBag />
            </div>
            <h2>Your cart is empty</h2>
            <p>
              Looks like you haven’t added anything yet. Explore our latest
              collections and find something you’ll love.
            </p>
            <NavLink to="/products">
              <Button>
                Start Shopping <FiArrowRight />
              </Button>
            </NavLink>
          </div>
        </div>
      </EmptyState>
    );
  }

  return (
    <Wrapper>
      <div className="container">
        <div className="page-head">
          <div>
            <span className="intro-data">Shopping Bag</span>
            <h1>Your Cart ({total_item})</h1>
          </div>
          <Button $variant="danger" onClick={clearCart} className="clear-btn">
            <FiTrash2 /> Clear Cart
          </Button>
        </div>

        <div className="cart-layout">
          {/* Items Column */}
          <div className="items-card">
            <div className="table-head">
              <span>Product</span>
              <span>Price</span>
              <span>Quantity</span>
              <span>Subtotal</span>
              <span />
            </div>

            <div className="items-list">
              {cart.map((curElem) => (
                <CartItem key={curElem.id} {...curElem} />
              ))}
            </div>

            <div className="card-footer">
              <NavLink to="/products" className="continue-link">
                <FiArrowLeft /> Continue Shopping
              </NavLink>
            </div>
          </div>

          {/* Summary Column */}
          <aside className="summary-card">
            <h2>Order Summary</h2>

            <div className="summary-rows">
              <div className="sum-row">
                <span>Subtotal ({total_item} items)</span>
                <strong>
                  <FormatPrice price={total_price} />
                </strong>
              </div>
              <div className="sum-row">
                <span>Shipping Fee</span>
                <strong>
                  <FormatPrice price={shipping_fee} />
                </strong>
              </div>
              <div className="sum-divider" />
              <div className="sum-row total">
                <span>Order Total</span>
                <strong className="total-val">
                  <FormatPrice price={total_price + shipping_fee} />
                </strong>
              </div>
            </div>

            <NavLink to="/checkout" className="checkout-link">
              <Button className="checkout-btn">
                <FiLock /> Proceed to Checkout
              </Button>
            </NavLink>

            <p className="secure-caption">
              Secure SSL encrypted checkout. Free 30-day returns on all items.
            </p>
          </aside>
        </div>
      </div>
    </Wrapper>
  );
};

const EmptyState = styled.section`
  padding: 8rem 0;

  .empty-card {
    max-width: 52rem;
    margin: 0 auto;
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 2.4rem;
    padding: 5.6rem 3.2rem;
    text-align: center;
    box-shadow: 0 8px 28px rgba(15, 23, 42, 0.04);

    .icon-circle {
      width: 7.6rem;
      height: 7.6rem;
      border-radius: 50%;
      background: #f0f9ff;
      color: ${({ theme }) => theme.colors.primary};
      font-size: 3.4rem;
      display: grid;
      place-items: center;
      margin: 0 auto 2rem;
    }

    h2 {
      font-size: 2.6rem;
      color: ${({ theme }) => theme.colors.navy};
      margin-bottom: 1rem;
    }

    p {
      color: ${({ theme }) => theme.colors.muted};
      margin-bottom: 2.8rem;
    }
  }
`;

const Wrapper = styled.section`
  padding: 4.8rem 0 2rem;

  .page-head {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 2rem;
    flex-wrap: wrap;
    margin-bottom: 3.2rem;

    h1 {
      font-size: clamp(2.6rem, 3.6vw, 3.8rem);
      color: ${({ theme }) => theme.colors.navy};
    }
  }

  .cart-layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 36rem;
    gap: 2.8rem;
    align-items: start;
  }

  .items-card {
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 2.2rem;
    overflow: hidden;
    box-shadow: 0 6px 22px rgba(15, 23, 42, 0.04);
  }

  .table-head {
    display: grid;
    grid-template-columns: 2.2fr 1fr 1.2fr 1fr 4.4rem;
    gap: 1.6rem;
    align-items: center;
    padding: 1.6rem 2.4rem;
    background: #f8fafc;
    border-bottom: 1px solid #e2e8f0;
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 1.25rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: ${({ theme }) => theme.colors.muted};
  }

  .items-list {
    display: flex;
    flex-direction: column;
  }

  .card-footer {
    padding: 1.8rem 2.4rem;
    background: #f8fafc;
    border-top: 1px solid #e2e8f0;

    .continue-link {
      display: inline-flex;
      align-items: center;
      gap: 0.7rem;
      font-family: ${({ theme }) => theme.fonts.heading};
      font-size: 1.45rem;
      font-weight: 700;
      color: ${({ theme }) => theme.colors.primary};
      transition: gap 0.2s ease;

      &:hover {
        gap: 1rem;
      }
    }
  }

  .summary-card {
    position: sticky;
    top: 9.6rem;
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 2.2rem;
    padding: 2.8rem;
    box-shadow: 0 8px 24px rgba(15, 23, 42, 0.05);

    h2 {
      font-size: 2rem;
      color: ${({ theme }) => theme.colors.navy};
      margin-bottom: 2rem;
    }
  }

  .summary-rows {
    display: flex;
    flex-direction: column;
    gap: 1.4rem;
    margin-bottom: 2.4rem;
  }

  .sum-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 1.5rem;
    color: ${({ theme }) => theme.colors.muted};

    strong {
      color: ${({ theme }) => theme.colors.navy};
      font-weight: 700;
    }

    &.total {
      font-size: 1.7rem;
      font-weight: 700;
      color: ${({ theme }) => theme.colors.navy};

      .total-val {
        font-family: ${({ theme }) => theme.fonts.heading};
        font-size: 2.4rem;
        color: ${({ theme }) => theme.colors.primary};
      }
    }
  }

  .sum-divider {
    height: 1px;
    background: #e2e8f0;
    margin: 0.4rem 0;
  }

  .checkout-link,
  .checkout-btn {
    width: 100%;
  }

  .secure-caption {
    margin: 1.4rem 0 0;
    text-align: center;
    font-size: 1.25rem;
    color: ${({ theme }) => theme.colors.muted};
  }

  /* Tablet: 700px - 1023px */
  @media (max-width: 1023px) {
    .cart-layout {
      grid-template-columns: 1fr;
    }

    .summary-card {
      position: static;
    }
  }

  /* Mobile: 300px - 699px */
  @media (max-width: 699px) {
    padding: 3.2rem 0 1rem;

    .table-head {
      display: none;
    }

    .page-head {
      flex-direction: column;
      align-items: flex-start;

      .clear-btn {
        width: 100%;
      }
    }

    .summary-card {
      padding: 2rem;
    }
  }
`;

export default Cart;
