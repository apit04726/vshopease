import styled from "styled-components";

export const Button = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.8rem;
  text-decoration: none;
  background: ${({ $variant, theme }) =>
    $variant === "outline"
      ? "transparent"
      : $variant === "danger"
      ? "#FEF2F2"
      : $variant === "dark"
      ? theme.colors.navy
      : theme.colors.gradient};
  color: ${({ $variant, theme }) =>
    $variant === "outline"
      ? theme.colors.navy
      : $variant === "danger"
      ? "#DC2626"
      : theme.colors.white};
  padding: 1.25rem 2.6rem;
  min-height: 4.6rem;
  border: ${({ $variant, theme }) =>
    $variant === "outline"
      ? `1.5px solid ${theme.colors.borderStrong}`
      : $variant === "danger"
      ? "1.5px solid #FECACA"
      : "none"};
  border-radius: 1.2rem;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.45rem;
  font-weight: 700;
  letter-spacing: 0.01em;
  text-align: center;
  cursor: pointer;
  white-space: nowrap;
  box-shadow: ${({ $variant }) =>
    $variant === "outline" || $variant === "danger"
      ? "none"
      : "0 8px 20px rgba(14, 165, 233, 0.22)"};
  transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease,
    border-color 0.2s ease, color 0.2s ease;

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: ${({ $variant }) =>
      $variant === "outline"
        ? "0 6px 16px rgba(15, 23, 42, 0.08)"
        : $variant === "danger"
        ? "0 6px 16px rgba(220, 38, 38, 0.14)"
        : "0 12px 26px rgba(14, 165, 233, 0.30)"};
    border-color: ${({ $variant, theme }) =>
      $variant === "outline"
        ? theme.colors.navy
        : $variant === "danger"
        ? "#EF4444"
        : "transparent"};
    background: ${({ $variant, theme }) =>
      $variant === "outline"
        ? "#FFFFFF"
        : $variant === "danger"
        ? "#EF4444"
        : $variant === "dark"
        ? theme.colors.navySoft
        : theme.colors.gradient};
    color: ${({ $variant, theme }) =>
      $variant === "outline" ? theme.colors.navy : theme.colors.white};
  }

  &:active:not(:disabled) {
    transform: translateY(0) scale(0.98);
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }

  a {
    text-decoration: none;
    color: inherit;
    font-size: inherit;
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
  }

  @media (max-width: 699px) {
    padding: 1.1rem 2rem;
    font-size: 1.4rem;
    min-height: 4.4rem;
  }
`;
