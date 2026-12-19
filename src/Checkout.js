import React, { useEffect } from "react";
import styled from "styled-components";
import { NavLink } from "react-router-dom";
import {
  FaLock,
  FaShoppingBag,
  FaTruck,
  FaCheckCircle,
  FaShieldAlt,
  FaCreditCard,
  FaUniversity,
  FaMobileAlt,
} from "react-icons/fa";
import { FiArrowLeft } from "react-icons/fi";
import { useCartContext } from "./context/cart_context";
import FormatPrice from "./Helpers/FormatPrice";
import { Button } from "./styles/Button";

const Checkout = () => {
  const { cart, total_price, shipping_fee } = useCartContext();
  const orderTotal = total_price + shipping_fee;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  function loadRazorpayScript() {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  }

  const handlePayment = async () => {
    const res = await loadRazorpayScript();
    if (!res || !window.Razorpay) {
      alert("Razorpay SDK failed to load. Are you online?");
      return;
    }
    const razorpayKey = "YOUR_RAZORPAY_KEY_ID";
    if (!razorpayKey || razorpayKey === "YOUR_RAZORPAY_KEY_ID") {
      alert("Please set your Razorpay key in Checkout.js");
      return;
    }

    const options = {
      key: razorpayKey,
      amount: orderTotal * 100,
      currency: "INR",
      name: "KV Shops",
      description: "Order Payment",
      handler: function (response) {
        alert("Payment Successful! Payment ID: " + response.razorpay_payment_id);
      },
      prefill: { name: "", email: "", contact: "" },
      theme: { color: "#0284C7" },
      modal: {
        ondismiss: function () {
          alert("Oops! Something went wrong. Payment Failed");
        },
      },
    };
    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <Wrapper>
      <div className="container">
        <div className="top-bar">
          <div>
            <NavLink to="/cart" className="back-link">
              <FiArrowLeft /> Back to Cart
            </NavLink>
            <h1>Secure Checkout</h1>
            <p className="subtitle">
              Complete your purchase safely with encrypted payment protection.
            </p>
          </div>
          <div className="ssl-badge">
            <FaShieldAlt />
            <span>256-bit SSL Secured</span>
          </div>
        </div>

        <div className="checkout-grid">
          {/* Order Summary */}
          <div className="panel">
            <div className="panel-head">
              <span className="ph-icon sky">
                <FaShoppingBag />
              </span>
              <h2>Order Summary</h2>
            </div>

            <div className="items-scroll">
              {cart.length === 0 ? (
                <p className="empty-note">Your cart is currently empty.</p>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="order-row">
                    <div className="item-left">
                      {item.image && (
                        <div className="mini-thumb">
                          <img src={item.image} alt={item.name} />
                        </div>
                      )}
                      <div>
                        <p className="item-name">{item.name}</p>
                        <p className="item-meta">
                          Qty: {item.amount} × <FormatPrice price={item.price} />
                        </p>
                      </div>
                    </div>
                    <strong className="item-price">
                      <FormatPrice price={item.price * item.amount} />
                    </strong>
                  </div>
                ))
              )}
            </div>

            <div className="breakdown">
              <div className="b-row">
                <span>Subtotal</span>
                <span>
                  <FormatPrice price={total_price} />
                </span>
              </div>
              <div className="b-row">
                <span>Shipping Fee</span>
                <span>
                  <FormatPrice price={shipping_fee} />
                </span>
              </div>
              <div className="b-divider" />
              <div className="b-row total">
                <span>Order Total</span>
                <span className="amount">
                  <FormatPrice price={orderTotal} />
                </span>
              </div>
            </div>

            <div className="delivery-box">
              <FaTruck className="truck" />
              <div>
                <strong>Fast Doorstep Shipping</strong>
                <span>Estimated delivery: 3–5 business days</span>
              </div>
            </div>
          </div>

          {/* Payment Card */}
          <div className="panel">
            <div className="panel-head">
              <span className="ph-icon emerald">
                <FaLock />
              </span>
              <h2>Payment Details</h2>
            </div>

            <div className="pay-hero">
              <span className="pay-label">Total Payable Amount</span>
              <div className="pay-value">
                <FormatPrice price={orderTotal} />
              </div>

              <div className="pay-features">
                <div>
                  <FaCheckCircle />
                  <span>256-bit SSL Bank-grade Encryption</span>
                </div>
                <div>
                  <FaCheckCircle />
                  <span>Zero Hidden Convenience Fees</span>
                </div>
                <div>
                  <FaCheckCircle />
                  <span>Instant Order Confirmation</span>
                </div>
              </div>

              <Button
                type="button"
                $variant="dark"
                className="pay-btn"
                onClick={handlePayment}
              >
                <FaLock /> Pay Securely with Razorpay
              </Button>

              <p className="pay-note">
                Card details are encrypted and never stored on our servers.
              </p>
            </div>

            <div className="methods-box">
              <span className="m-label">Accepted Payment Methods</span>
              <div className="m-icons">
                <span>
                  <FaCreditCard /> Cards
                </span>
                <span>
                  <FaUniversity /> Net Banking
                </span>
                <span>
                  <FaMobileAlt /> UPI / Wallets
                </span>
              </div>
            </div>

            <div className="support-box">
              <strong>Need Help With Your Order?</strong>
              <p>
                Reach us at <span>support@kvshops.com</span> or call{" "}
                <span>+91 9876543210</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  padding: 4.8rem 0 2rem;

  .top-bar {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 2rem;
    flex-wrap: wrap;
    margin-bottom: 3.2rem;

    .back-link {
      display: inline-flex;
      align-items: center;
      gap: 0.6rem;
      font-size: 1.4rem;
      font-weight: 600;
      color: ${({ theme }) => theme.colors.primary};
      margin-bottom: 0.8rem;
    }

    h1 {
      font-size: clamp(2.8rem, 3.8vw, 4rem);
      color: ${({ theme }) => theme.colors.navy};
      margin-bottom: 0.6rem;
    }

    .subtitle {
      font-size: 1.5rem;
      color: ${({ theme }) => theme.colors.muted};
      margin: 0;
    }
  }

  .ssl-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.8rem;
    padding: 1rem 1.8rem;
    border-radius: 999px;
    background: #ecfdf5;
    border: 1px solid #a7f3d0;
    color: #047857;
    font-size: 1.35rem;
    font-weight: 700;
  }

  .checkout-grid {
    display: grid;
    grid-template-columns: 1.05fr 0.95fr;
    gap: 2.8rem;
    align-items: start;
  }

  .panel {
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 2.4rem;
    padding: 3rem;
    box-shadow: 0 8px 28px rgba(15, 23, 42, 0.04);
  }

  .panel-head {
    display: flex;
    align-items: center;
    gap: 1.2rem;
    margin-bottom: 2.2rem;

    h2 {
      font-size: 2.1rem;
      color: ${({ theme }) => theme.colors.navy};
    }

    .ph-icon {
      width: 4.2rem;
      height: 4.2rem;
      border-radius: 1.2rem;
      display: grid;
      place-items: center;
      font-size: 1.8rem;

      &.sky {
        background: #e0f2fe;
        color: #0284c7;
      }

      &.emerald {
        background: #ecfdf5;
        color: #059669;
      }
    }
  }

  .items-scroll {
    max-height: 36rem;
    overflow-y: auto;
    padding-right: 0.4rem;
    margin-bottom: 2rem;
  }

  .empty-note {
    color: ${({ theme }) => theme.colors.muted};
    text-align: center;
    padding: 2rem 0;
  }

  .order-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1.4rem;
    padding: 1.4rem 0;
    border-bottom: 1px solid #f1f5f9;

    &:last-child {
      border-bottom: none;
    }

    .item-left {
      display: flex;
      align-items: center;
      gap: 1.2rem;
      min-width: 0;
    }

    .mini-thumb {
      width: 5.4rem;
      height: 5.4rem;
      border-radius: 1rem;
      border: 1px solid #e2e8f0;
      background: #f8fafc;
      padding: 0.5rem;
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

    .item-name {
      font-size: 1.45rem;
      font-weight: 600;
      color: ${({ theme }) => theme.colors.navy};
      margin: 0 0 0.25rem;
    }

    .item-meta {
      font-size: 1.28rem;
      color: ${({ theme }) => theme.colors.muted};
      margin: 0;
    }

    .item-price {
      font-family: ${({ theme }) => theme.fonts.heading};
      font-size: 1.55rem;
      color: ${({ theme }) => theme.colors.navy};
      white-space: nowrap;
    }
  }

  .breakdown {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 1.6rem;
    padding: 2rem;
    margin-bottom: 2rem;

    .b-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 1.5rem;
      color: ${({ theme }) => theme.colors.text};
      margin-bottom: 1rem;

      &:last-child {
        margin-bottom: 0;
      }

      &.total {
        font-family: ${({ theme }) => theme.fonts.heading};
        font-size: 1.7rem;
        font-weight: 700;
        color: ${({ theme }) => theme.colors.navy};

        .amount {
          font-size: 2.3rem;
          color: ${({ theme }) => theme.colors.primary};
        }
      }
    }

    .b-divider {
      height: 1px;
      background: #e2e8f0;
      margin: 1.2rem 0;
    }
  }

  .delivery-box {
    display: flex;
    align-items: center;
    gap: 1.4rem;
    padding: 1.6rem;
    border-radius: 1.4rem;
    background: #ecfdf5;
    border: 1px solid #a7f3d0;

    .truck {
      font-size: 2.4rem;
      color: #059669;
      flex-shrink: 0;
    }

    strong {
      display: block;
      font-size: 1.45rem;
      color: #065f46;
    }

    span {
      font-size: 1.3rem;
      color: #047857;
    }
  }

  .pay-hero {
    background: ${({ theme }) => theme.colors.gradientNavy};
    border-radius: 2rem;
    padding: 2.8rem;
    color: #fff;
    margin-bottom: 2rem;

    .pay-label {
      display: block;
      text-align: center;
      font-size: 1.35rem;
      color: #cbd5e1;
      margin-bottom: 0.6rem;
    }

    .pay-value {
      text-align: center;
      font-family: ${({ theme }) => theme.fonts.heading};
      font-size: clamp(3rem, 3.6vw, 4rem);
      font-weight: 800;
      margin-bottom: 2.4rem;
    }

    .pay-features {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      margin-bottom: 2.4rem;

      div {
        display: flex;
        align-items: center;
        gap: 0.9rem;
        font-size: 1.4rem;
        color: #e2e8f0;

        svg {
          color: #34d399;
          flex-shrink: 0;
        }
      }
    }

    .pay-btn {
      width: 100%;
      background: ${({ theme }) => theme.colors.gradient};
      color: #fff;
      min-height: 5.2rem;
      font-size: 1.55rem;
    }

    .pay-note {
      margin: 1.4rem 0 0;
      text-align: center;
      font-size: 1.25rem;
      color: #94a3b8;
    }
  }

  .methods-box {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 1.4rem;
    padding: 1.6rem;
    text-align: center;
    margin-bottom: 1.6rem;

    .m-label {
      display: block;
      font-size: 1.25rem;
      font-weight: 600;
      color: ${({ theme }) => theme.colors.muted};
      margin-bottom: 1rem;
    }

    .m-icons {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 1.2rem;

      span {
        display: inline-flex;
        align-items: center;
        gap: 0.6rem;
        padding: 0.6rem 1.2rem;
        border-radius: 999px;
        background: #fff;
        border: 1px solid #e2e8f0;
        font-size: 1.25rem;
        font-weight: 600;
        color: ${({ theme }) => theme.colors.navy};

        svg {
          color: ${({ theme }) => theme.colors.primary};
        }
      }
    }
  }

  .support-box {
    text-align: center;
    padding: 1.6rem;
    border-radius: 1.4rem;
    border: 1px dashed #cbd5e1;

    strong {
      display: block;
      font-size: 1.45rem;
      color: ${({ theme }) => theme.colors.navy};
      margin-bottom: 0.4rem;
    }

    p {
      margin: 0;
      font-size: 1.32rem;
      color: ${({ theme }) => theme.colors.muted};

      span {
        color: ${({ theme }) => theme.colors.primary};
        font-weight: 600;
      }
    }
  }

  @media (max-width: 1023px) {
    .checkout-grid {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 699px) {
    padding: 3.2rem 0 1rem;

    .panel,
    .pay-hero {
      padding: 2rem;
      border-radius: 1.8rem;
    }

    .order-row {
      flex-direction: column;
      align-items: flex-start;

      .item-price {
        align-self: flex-end;
      }
    }
  }
`;

export default Checkout;
