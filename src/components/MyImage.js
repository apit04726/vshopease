import React, { useState, useEffect } from "react";
import styled from "styled-components";

const MyImage = ({ imgs = [{ url: "" }] }) => {
  const safeImgs =
    Array.isArray(imgs) && imgs.length > 0 ? imgs : [{ url: "", filename: "" }];
  const [mainImage, setMainImage] = useState(safeImgs[0]);

  useEffect(() => {
    if (Array.isArray(imgs) && imgs.length > 0) {
      setMainImage(imgs[0]);
    } else {
      setMainImage({ url: "", filename: "" });
    }
  }, [imgs]);

  return (
    <Wrapper>
      <div className="thumbs">
        {safeImgs.map((curElm, index) => {
          const active = mainImage?.url === curElm?.url && mainImage?.filename === curElm?.filename;
          return (
            <button
              type="button"
              key={index}
              className={active ? "thumb active" : "thumb"}
              onClick={() => setMainImage(curElm)}
              aria-label={`View image ${index + 1}`}
            >
              <img
                src={curElm?.url || ""}
                alt={curElm?.filename || `Product thumbnail ${index + 1}`}
              />
            </button>
          );
        })}
      </div>

      <div className="main-stage">
        <img
          src={mainImage?.url || ""}
          alt={mainImage?.filename || "Selected product"}
        />
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.div`
  display: grid;
  grid-template-columns: 8.6rem minmax(0, 1fr);
  gap: 1.8rem;
  align-items: start;

  .thumbs {
    display: flex;
    flex-direction: column;
    gap: 1.2rem;
  }

  .thumb {
    width: 8.6rem;
    height: 8.6rem;
    padding: 0.8rem;
    border-radius: 1.4rem;
    border: 2px solid #e2e8f0;
    background: #f8fafc;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s ease;

    img {
      max-width: 100%;
      max-height: 100%;
      object-fit: contain;
    }

    &:hover {
      border-color: #7dd3fc;
    }

    &.active {
      border-color: ${({ theme }) => theme.colors.primary};
      background: #ffffff;
      box-shadow: 0 4px 12px rgba(14, 165, 233, 0.18);
    }
  }

  .main-stage {
    background: #f8fafc;
    border: 1px solid #f1f5f9;
    border-radius: 2rem;
    padding: 3.2rem;
    aspect-ratio: 1 / 1;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;

    img {
      max-width: 92%;
      max-height: 92%;
      object-fit: contain;
      transition: transform 0.35s ease;
    }

    &:hover img {
      transform: scale(1.04);
    }
  }

  @media (max-width: 699px) {
    grid-template-columns: 1fr;

    .main-stage {
      order: 1;
      padding: 2rem;
      aspect-ratio: 4 / 3.4;
    }

    .thumbs {
      order: 2;
      flex-direction: row;
      justify-content: center;
      flex-wrap: wrap;
    }

    .thumb {
      width: 6.8rem;
      height: 6.8rem;
    }
  }
`;

export default MyImage;
