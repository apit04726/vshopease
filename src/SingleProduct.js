import { useEffect } from "react";
import styled from "styled-components";
import { useParams } from "react-router-dom";
import { MdSecurity, MdCheckCircle } from "react-icons/md";
import { TbTruckDelivery, TbReplace, TbShieldCheck } from "react-icons/tb";
import { useProductContext } from "./context/productcontex";
import PageNavigation from "./components/PageNavigation";
import MyImage from "./components/MyImage";
import FormatPrice from "./Helpers/FormatPrice";
import Star from "./components/Star";
import AddToCart from "./components/AddToCart";

const SingleProduct = () => {
  const { getSingleProduct, isSingleLoading, singleProduct } =
    useProductContext();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      getSingleProduct(id);
    }
  }, [getSingleProduct, id]);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }, [id]);

  const {
    name = "",
    company = "",
    price = 0,
    discountPercentage = 0,
    description = "",
    stock = 0,
    stars = 0,
    reviews = 0,
    image = [],
  } = singleProduct || {};

  const discountPct =
    discountPercentage > 0 ? Math.round(discountPercentage) : 15;
  const mrpPrice =
    price > 0 ? Math.round(price / (1 - Math.min(discountPct, 65) / 100)) : 0;

  if (isSingleLoading) {
    return (
      <LoadingWrap>
        <div className="container loading-grid">
          <div className="skeleton-box sk-media" />
          <div className="sk-col">
            <div className="skeleton-box sk-title" />
            <div className="skeleton-box sk-line short" />
            <div className="skeleton-box sk-line" />
            <div className="skeleton-box sk-line" />
            <div className="skeleton-box sk-btn" />
          </div>
        </div>
      </LoadingWrap>
    );
  }

  return (
    <Wrapper>
      <PageNavigation title={name} />

      <div className="container pdp-wrap">
        <div className="pdp-grid">
          {/* Left: Image Gallery */}
          <div className="gallery-card">
            <MyImage imgs={Array.isArray(image) ? image : []} />
          </div>

          {/* Right: Product Info */}
          <div className="info-card">
            <div className="badge-row">
              <span className="brand-pill">{company || "Featured"}</span>
              <span className={`stock-pill ${stock > 0 ? "in" : "out"}`}>
                <MdCheckCircle />
                {stock > 0 ? `In Stock (${stock})` : "Out of Stock"}
              </span>
            </div>

            <h1>{name}</h1>
            <Star stars={stars} reviews={reviews} />

            <div className="price-box">
              <div className="deal-row">
                <span className="deal-price">
                  <FormatPrice price={price} />
                </span>
                {discountPct > 0 && (
                  <span className="discount-badge">{discountPct}% OFF</span>
                )}
              </div>
              <p className="mrp-line">
                MRP: <del><FormatPrice price={mrpPrice} /></del>
                <span className="tax-note">Inclusive of all taxes</span>
              </p>
            </div>

            <p className="product-desc">{description}</p>

            {/* Perks */}
            <div className="perks-grid">
              <div className="perk-item">
                <TbTruckDelivery className="perk-icon" />
                <span>Free Delivery</span>
              </div>
              <div className="perk-item">
                <TbReplace className="perk-icon" />
                <span>30-Day Replace</span>
              </div>
              <div className="perk-item">
                <TbShieldCheck className="perk-icon" />
                <span>KV Shops Assured</span>
              </div>
              <div className="perk-item">
                <MdSecurity className="perk-icon" />
                <span>2-Year Warranty</span>
              </div>
            </div>

            <div className="meta-table">
              <div>
                <span>Product ID</span>
                <strong>#{id}</strong>
              </div>
              <div>
                <span>Department</span>
                <strong>{company}</strong>
              </div>
            </div>

            {stock > 0 && (
              <div className="purchase-box">
                <AddToCart product={singleProduct} />
              </div>
            )}
          </div>
        </div>
      </div>
    </Wrapper>
  );
};

const LoadingWrap = styled.section`
  padding: 6rem 0;

  .loading-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
  }

  .sk-media {
    height: 46rem;
    border-radius: 2rem;
  }

  .sk-col {
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }

  .sk-title {
    height: 4.5rem;
    width: 85%;
  }

  .sk-line {
    height: 2rem;
    width: 100%;

    &.short {
      width: 45%;
    }
  }

  .sk-btn {
    height: 5.2rem;
    width: 60%;
    margin-top: 2rem;
  }

  @media (max-width: 1023px) {
    .loading-grid {
      grid-template-columns: 1fr;
    }
    .sk-media {
      height: 32rem;
    }
  }
`;

const Wrapper = styled.section`
  padding-bottom: 4rem;

  .pdp-wrap {
    padding-top: 3.6rem;
    padding-bottom: 4rem;
  }

  .pdp-grid {
    display: grid;
    grid-template-columns: 1fr 1.05fr;
    gap: 4rem;
    align-items: start;
  }

  .gallery-card {
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 2.4rem;
    padding: 2.8rem;
    box-shadow: 0 6px 24px rgba(15, 23, 42, 0.04);
    position: sticky;
    top: 9.6rem;
  }

  .info-card {
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 2.4rem;
    padding: 3.6rem;
    display: flex;
    flex-direction: column;
    gap: 2rem;
    box-shadow: 0 6px 24px rgba(15, 23, 42, 0.04);

    h1 {
      font-size: clamp(2.4rem, 3vw, 3.4rem);
      color: ${({ theme }) => theme.colors.navy};
      line-height: 1.2;
    }
  }

  .badge-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 1rem;
  }

  .brand-pill {
    font-size: 1.2rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    padding: 0.5rem 1.2rem;
    border-radius: 999px;
    background: #f0f9ff;
    color: ${({ theme }) => theme.colors.primary};
  }

  .stock-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 1.25rem;
    font-weight: 700;
    padding: 0.5rem 1.2rem;
    border-radius: 999px;

    &.in {
      background: #ecfdf5;
      color: #047857;
    }

    &.out {
      background: #fef2f2;
      color: #dc2626;
    }
  }

  .price-box {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 1.6rem;
    padding: 2rem;

    .deal-row {
      display: flex;
      align-items: center;
      gap: 1.2rem;
      flex-wrap: wrap;
    }

    .deal-price {
      font-family: ${({ theme }) => theme.fonts.heading};
      font-size: 3.2rem;
      font-weight: 800;
      color: ${({ theme }) => theme.colors.navy};
    }

    .discount-badge {
      background: #ecfdf5;
      color: #059669;
      border: 1px solid #a7f3d0;
      font-size: 1.25rem;
      font-weight: 800;
      padding: 0.4rem 1rem;
      border-radius: 999px;
    }

    .mrp-line {
      font-size: 1.4rem;
      color: ${({ theme }) => theme.colors.muted};
      margin: 0.6rem 0 0;

      .tax-note {
        margin-left: 1rem;
        font-size: 1.25rem;
        color: #64748b;
      }
    }
  }

  .product-desc {
    font-size: 1.55rem;
    line-height: 1.75;
    color: ${({ theme }) => theme.colors.text};
    margin: 0;
  }

  .perks-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1.2rem;
  }

  .perk-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 0.7rem;
    padding: 1.4rem 0.8rem;
    border-radius: 1.4rem;
    background: #f8fafc;
    border: 1px solid #e2e8f0;

    .perk-icon {
      font-size: 2.4rem;
      color: ${({ theme }) => theme.colors.primary};
    }

    span {
      font-size: 1.2rem;
      font-weight: 600;
      color: ${({ theme }) => theme.colors.navy};
    }
  }

  .meta-table {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.2rem;
    padding: 1.6rem 0;
    border-top: 1px solid #e2e8f0;
    border-bottom: 1px solid #e2e8f0;

    div {
      display: flex;
      flex-direction: column;
      gap: 0.3rem;

      span {
        font-size: 1.25rem;
        color: ${({ theme }) => theme.colors.muted};
      }

      strong {
        font-size: 1.45rem;
        color: ${({ theme }) => theme.colors.navy};
        text-transform: capitalize;
      }
    }
  }

  /* Tablet: 700px - 1023px */
  @media (max-width: 1023px) {
    .pdp-grid {
      grid-template-columns: 1fr;
      gap: 2.8rem;
    }

    .gallery-card {
      position: static;
    }

    .perks-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  /* Mobile: 300px - 699px */
  @media (max-width: 699px) {
    .pdp-wrap {
      padding-top: 2rem;
    }

    .gallery-card,
    .info-card {
      padding: 2rem;
      border-radius: 1.8rem;
    }

    .price-box .deal-price {
      font-size: 2.6rem;
    }
  }
`;

export default SingleProduct;
