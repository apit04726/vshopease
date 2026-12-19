import { NavLink } from "react-router-dom";
import styled from "styled-components";
import { FiArrowRight, FiStar } from "react-icons/fi";
import FormatPrice from "../Helpers/FormatPrice";
import { Button } from "../styles/Button";

const ListView = ({ products }) => {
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
      {products.map((curElem) => {
        const { id, name, image, price, description, category, stars } = curElem;
        return (
          <article key={id} className="list-card">
            <div className="media-box">
              <img src={image} alt={name} loading="lazy" />
            </div>
            <div className="card-info">
              <div className="meta-row">
                <span className="cat-pill">{category}</span>
                {stars > 0 && (
                  <span className="rating">
                    <FiStar className="star" /> {Number(stars).toFixed(1)}
                  </span>
                )}
              </div>
              <h3>{name}</h3>
              <p className="desc">
                {description.length > 150
                  ? `${description.slice(0, 150)}...`
                  : description}
              </p>
              <div className="bottom-row">
                <span className="price">
                  <FormatPrice price={price} />
                </span>
                <NavLink to={`/kvshops/${id}`}>
                  <Button className="read-btn">
                    View Product <FiArrowRight />
                  </Button>
                </NavLink>
              </div>
            </div>
          </article>
        );
      })}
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
  display: flex;
  flex-direction: column;
  gap: 2rem;
  animation: vsFadeUp 0.4s ease both;

  .list-card {
    display: grid;
    grid-template-columns: 24rem minmax(0, 1fr);
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 2rem;
    overflow: hidden;
    transition: transform 0.25s ease, box-shadow 0.25s ease,
      border-color 0.25s ease;

    &:hover {
      transform: translateY(-3px);
      border-color: #bae6fd;
      box-shadow: 0 14px 30px rgba(11, 31, 58, 0.08);

      .media-box img {
        transform: scale(1.06);
      }
    }
  }

  .media-box {
    background: #f8fafc;
    padding: 2.2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    border-right: 1px solid #f1f5f9;

    img {
      max-height: 19rem;
      max-width: 100%;
      object-fit: contain;
      transition: transform 0.3s ease;
    }
  }

  .card-info {
    padding: 2.4rem 2.8rem;
    display: flex;
    flex-direction: column;
    gap: 1.2rem;

    h3 {
      font-size: 2rem;
      font-weight: 700;
      color: ${({ theme }) => theme.colors.navy};
    }

    .desc {
      font-size: 1.48rem;
      color: ${({ theme }) => theme.colors.muted};
      line-height: 1.65;
      margin: 0;
    }
  }

  .meta-row {
    display: flex;
    align-items: center;
    gap: 1.2rem;

    .cat-pill {
      font-size: 1.15rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: ${({ theme }) => theme.colors.primary};
      background: #f0f9ff;
      padding: 0.35rem 1rem;
      border-radius: 999px;
    }

    .rating {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      font-size: 1.3rem;
      font-weight: 700;
      color: #92400e;

      .star {
        color: #f59e0b;
        fill: #f59e0b;
      }
    }
  }

  .bottom-row {
    margin-top: auto;
    padding-top: 1.2rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1.6rem;
    flex-wrap: wrap;

    .price {
      font-family: ${({ theme }) => theme.fonts.heading};
      font-size: 2.4rem;
      font-weight: 800;
      color: ${({ theme }) => theme.colors.navy};
    }
  }

  @media (max-width: 699px) {
    .list-card {
      grid-template-columns: 1fr;
    }

    .media-box {
      border-right: none;
      border-bottom: 1px solid #f1f5f9;
      padding: 2rem;

      img {
        max-height: 17rem;
      }
    }

    .card-info {
      padding: 1.8rem;
    }

    .bottom-row {
      flex-direction: column;
      align-items: stretch;

      a,
      button {
        width: 100%;
      }
    }
  }
`;

export default ListView;
