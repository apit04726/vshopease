import styled from "styled-components";

export const Container = styled.div`
  width: 100%;
  max-width: 132rem;
  margin: 0 auto;
  padding: 0 3.2rem;

  @media (max-width: 1023px) {
    padding: 0 2.4rem;
  }

  @media (max-width: 699px) {
    padding: 0 1.6rem;
  }
`;
