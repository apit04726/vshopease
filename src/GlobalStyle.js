import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    font-size: 62.5%;
    overflow-x: clip;
    scroll-behavior: smooth;
  }

  body {
    font-family: ${({ theme }) => theme.fonts.body};
    background-color: ${({ theme }) => theme.colors.bg};
    color: ${({ theme }) => theme.colors.text};
    overflow-x: clip;
    min-height: 100vh;
    line-height: 1.6;
    scrollbar-color: #94a3b8 #f1f5f9;
    scrollbar-width: thin;
  }

  .app-shell {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
    overflow-x: clip;
  }

  .app-main {
    flex: 1;
    width: 100%;
    padding-top: 7.6rem;
  }

  body::-webkit-scrollbar {
    width: 0.8rem;
  }

  body::-webkit-scrollbar-track {
    background: #f1f5f9;
  }

  body::-webkit-scrollbar-thumb {
    background: #94a3b8;
    border-radius: 999px;
  }

  body::-webkit-scrollbar-thumb:hover {
    background: #64748b;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: ${({ theme }) => theme.fonts.heading};
    color: ${({ theme }) => theme.colors.heading};
    letter-spacing: -0.025em;
    line-height: 1.2;
  }

  h1 {
    font-size: clamp(3.2rem, 5vw, 5.8rem);
    font-weight: 800;
  }

  h2 {
    font-size: clamp(2.4rem, 3.4vw, 4rem);
    font-weight: 700;
  }

  h3 {
    font-size: 1.8rem;
    font-weight: 600;
  }

  p, button, input, select, textarea {
    font-family: ${({ theme }) => theme.fonts.body};
  }

  p {
    color: ${({ theme }) => theme.colors.text};
    font-size: 1.6rem;
    line-height: 1.65;
  }

  a {
    text-decoration: none;
    color: inherit;
  }

  li {
    list-style: none;
  }

  img {
    max-width: 100%;
    display: block;
  }

  .container {
    width: 100%;
    max-width: 132rem;
    margin: 0 auto;
    padding: 0 3.2rem;
  }

  .grid {
    display: grid;
    gap: 3.2rem;
  }

  .grid-two-column {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .grid-three-column {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .grid-four-column {
    grid-template-columns: 1.4fr 1.2fr 0.8fr 0.9fr;
  }

  .grid-five-column {
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }

  .common-heading {
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: clamp(2.6rem, 3.2vw, 3.8rem);
    font-weight: 800;
    color: ${({ theme }) => theme.colors.heading};
    letter-spacing: -0.03em;
    margin-bottom: 1.2rem;
    text-transform: capitalize;
  }

  .intro-data {
    display: inline-flex;
    align-items: center;
    gap: 0.8rem;
    font-size: 1.25rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.emeraldDark};
    background: #ecfdf5;
    border: 1px solid #a7f3d0;
    padding: 0.5rem 1.4rem;
    border-radius: 999px;
    margin-bottom: 1.6rem;
  }

  .caption {
    position: absolute;
    top: 1.2rem;
    right: 1.2rem;
    text-transform: capitalize;
    background: rgba(255, 255, 255, 0.94);
    backdrop-filter: blur(8px);
    color: ${({ theme }) => theme.colors.navy};
    border: 1px solid ${({ theme }) => theme.colors.border};
    padding: 0.4rem 1.2rem;
    font-size: 1.15rem;
    font-weight: 600;
    border-radius: 999px;
    z-index: 2;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.06);
  }

  input, textarea, select {
    color: ${({ theme }) => theme.colors.heading};
    background-color: ${({ theme }) => theme.colors.white};
    padding: 1.2rem 1.6rem;
    border: 1.5px solid ${({ theme }) => theme.colors.border};
    border-radius: 1rem;
    font-size: 1.5rem;
    outline: none;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
  }

  input:focus, textarea:focus, select:focus {
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.16);
  }

  /* Tablet: 700px - 1023px */
  @media (max-width: 1023px) {
    .app-main {
      padding-top: 7rem;
    }

    .container {
      padding: 0 2.4rem;
    }

    .grid {
      gap: 2.4rem;
    }

    .grid-three-column {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .grid-four-column {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  /* Mobile: 300px - 699px */
  @media (max-width: 699px) {
    html {
      font-size: 58%;
    }

    .app-main {
      padding-top: 6.4rem;
    }

    .container {
      padding: 0 1.6rem;
    }

    .grid {
      gap: 1.8rem;
    }

    .grid-two-column,
    .grid-three-column,
    .grid-four-column {
      grid-template-columns: 1fr;
    }
  }
`;
