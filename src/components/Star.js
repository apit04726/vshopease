import { FaStar, FaStarHalfAlt } from "react-icons/fa";
import { AiOutlineStar } from "react-icons/ai";
import styled from "styled-components";

const Star = ({ stars = 0, reviews = 0 }) => {
  const ratingStar = Array.from({ length: 5 }, (_, index) => {
    const number = index + 0.5;
    return (
      <span key={index} className="star-span">
        {stars >= index + 1 ? (
          <FaStar className="icon filled" />
        ) : stars >= number ? (
          <FaStarHalfAlt className="icon filled" />
        ) : (
          <AiOutlineStar className="icon empty" />
        )}
      </span>
    );
  });

  return (
    <Wrapper>
      <div className="stars-row">{ratingStar}</div>
      <span className="score">{Number(stars).toFixed(1)}</span>
      <span className="reviews">({reviews} customer reviews)</span>
    </Wrapper>
  );
};

const Wrapper = styled.div`
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.8rem;

  .stars-row {
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
  }

  .star-span {
    display: inline-flex;
  }

  .icon {
    font-size: 1.8rem;

    &.filled {
      color: #f59e0b;
    }

    &.empty {
      color: #cbd5e1;
      font-size: 2rem;
    }
  }

  .score {
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 1.45rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.navy};
  }

  .reviews {
    font-size: 1.4rem;
    color: ${({ theme }) => theme.colors.muted};
  }
`;

export default Star;
