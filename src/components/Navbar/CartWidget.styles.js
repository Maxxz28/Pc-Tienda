import styled from 'styled-components';

export const CartLink = styled.span`
  display: grid;
  place-items: center;
  position: relative;
  width: 44px;
  height: 44px;
  text-decoration: none;
  color: var(--navbar-text);
  transition: opacity 0.2s;
  cursor: pointer;

  &:hover {
    opacity: 0.8;
  }

  @media (max-width: 380px) {
    width: 38px;
    height: 38px;
  }
`;

export const CartIndicator = styled.span`
  position: absolute;
  top: -2px;
  right: -2px;
  background-color: var(--btn-primary-fill);
  color: white;
  border-radius: 50%;
  padding: 2px 6px;
  font-size: 0.75rem;
  font-weight: bold;
  line-height: 1.2;
`;
