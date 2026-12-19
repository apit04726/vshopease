import styled, { keyframes } from "styled-components";

const brands = [
  { name: "Nykaa", src: "/images/brands/nykaa.svg" },
  { name: "Lakmé", src: "/images/brands/lakme.svg" },
  { name: "Maybelline New York", src: "/images/brands/maybelline.svg" },
  { name: "Ray-Ban", src: "/images/brands/rayban-red.svg" },
  { name: "Rolex", src: "/images/brands/rolex.svg" },
  { name: "Swatch", src: "/images/brands/swatch.svg" },
  { name: "H&M", src: "/images/brands/hm.svg" },
  { name: "Levi's", src: "/images/brands/levis.svg" },
  { name: "Tommy Hilfiger", src: "/images/brands/tommy-hilfiger.svg" },
  { name: "Lacoste", src: "/images/brands/lacoste.svg" },
  { name: "Nike", src: "/images/brands/nike.svg" },
];

const Trusted = () => {
  // Duplicate twice for seamless infinite news-headline marquee loop
  const loopBrands = [...brands, ...brands];

  return (
    <Wrapper>
      <div className="container">
        <p className="trusted-title">Trusted by 1,000+ leading brands worldwide</p>
      </div>

      <div className="marquee-viewport">
        <div className="marquee-track">
          {loopBrands.map((brand, index) => (
            <div
              className="brand-tile"
              key={`${brand.name}-${index}`}
              aria-hidden={index >= brands.length}
              title={brand.name}
            >
              <img src={brand.src} alt={brand.name} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </Wrapper>
  );
};

const marqueeScroll = keyframes`
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
`;

const Wrapper = styled.section`
  padding: 5.6rem 0 2rem;
  background-color: ${({ theme }) => theme.colors.bg};
  overflow: hidden;

  .trusted-title {
    text-align: center;
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 1.5rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.muted};
    margin-bottom: 3rem;
  }

  .marquee-viewport {
    position: relative;
    width: 100%;
    max-width: 132rem;
    margin: 0 auto;
    overflow: hidden;
    padding: 0.8rem 0;
    -webkit-mask-image: linear-gradient(
      to right,
      transparent 0%,
      #000 7%,
      #000 93%,
      transparent 100%
    );
    mask-image: linear-gradient(
      to right,
      transparent 0%,
      #000 7%,
      #000 93%,
      transparent 100%
    );

    &:hover .marquee-track {
      animation-play-state: paused;
    }
  }

  .marquee-track {
    display: flex;
    align-items: center;
    width: max-content;
    gap: 2.2rem;
    animation: ${marqueeScroll} 28s linear infinite;
    will-change: transform;
  }

  .brand-tile {
    flex: 0 0 auto;
    width: 21rem;
    height: 10rem;
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 1.6rem;
    padding: 1.8rem 2.4rem;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 14px rgba(15, 23, 42, 0.04);
    transition: transform 0.25s ease, box-shadow 0.25s ease,
      border-color 0.25s ease;

    img {
      max-height: 5.4rem;
      max-width: 15rem;
      width: auto;
      height: auto;
      object-fit: contain;
      filter: none;
      opacity: 1;
      transition: transform 0.25s ease;
    }

    &:hover {
      border-color: #bae6fd;
      box-shadow: 0 12px 24px rgba(11, 31, 58, 0.08);
      transform: translateY(-4px);

      img {
        transform: scale(1.06);
      }
    }
  }

  /* Tablet: 700px - 1023px */
  @media (max-width: 1023px) {
    .marquee-track {
      gap: 1.6rem;
      animation-duration: 24s;
    }

    .brand-tile {
      width: 18.5rem;
      height: 8.8rem;
      padding: 1.5rem 2rem;

      img {
        max-height: 4.6rem;
        max-width: 13.5rem;
      }
    }
  }

  /* Mobile: 300px - 699px */
  @media (max-width: 699px) {
    padding: 4rem 0 1rem;

    .marquee-track {
      gap: 1.2rem;
      animation-duration: 20s;
    }

    .brand-tile {
      width: 15.5rem;
      height: 7.6rem;
      padding: 1.2rem 1.6rem;
      border-radius: 1.3rem;

      img {
        max-height: 4rem;
        max-width: 11.5rem;
      }
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .marquee-track {
      animation: none;
    }
  }
`;

export default Trusted;
