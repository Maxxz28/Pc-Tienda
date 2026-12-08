import styled from 'styled-components';

export const CartContainer = styled.div`
  background-color: var(--card-bg);
  border: 1px solid var(--border-color);
  padding: 2rem;
  border-radius: 12px;
  box-shadow: var(--card-shadow);

  h2 {
    font-size: 1.6rem;
    margin-bottom: 1.25rem;
  }

  @media (max-width: 576px) {
    padding: 1.25rem;

    h2 {
      font-size: 1.35rem;
    }
  }
`;

export const CartEmpty = styled.div`
  text-align: center;
  padding: 4rem 1.5rem;
  background-color: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  box-shadow: var(--card-shadow);

  h2 {
    margin-bottom: 0.75rem;
    color: var(--text-color);
    font-size: 1.6rem;
  }

  p {
    color: var(--text-muted);
    margin-bottom: 1.75rem;
  }

  @media (max-width: 576px) {
    padding: 3rem 1.25rem;
  }
`;

export const CartIcon = styled.span`
  display: inline-flex;
  color: var(--btn-primary);
  margin-bottom: 1.25rem;
`;

export const CartItems = styled.div`
  margin-bottom: 2rem;
`;

export const CartItem = styled.div`
  display: flex;
  align-items: center;
  padding: 1.25rem 0;
  border-bottom: 1px solid var(--border-color);
  gap: 1.5rem;

  &:last-child {
    border-bottom: none;
  }

  img {
    width: 96px;
    height: 96px;
    object-fit: contain;
    padding: 0.5rem;
    border: 1px solid var(--border-color);
    border-radius: 10px;
    background: linear-gradient(180deg, #ffffff 0%, #f4eeeb 100%);
    flex-shrink: 0;
  }

  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
    gap: 1rem;
  }
`;

export const ItemDetails = styled.div`
  flex: 1;

  h3 {
    margin: 0 0 0.5rem 0;
    font-size: 1.05rem;
    color: var(--text-color);
  }

  p {
    margin: 0.2rem 0;
    font-size: 0.9rem;
    color: var(--text-muted);
  }
`;

export const ItemSubtotal = styled.p`
  font-weight: 700;
  font-size: 1rem !important;
  color: var(--price-color) !important;
  margin-top: 0.4rem !important;
`;

export const CartSummary = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  background-color: var(--bg-color);
  border: 1px solid var(--border-color);
  padding: 1.5rem;
  border-radius: 12px;

  h3 {
    margin: 0;
    font-size: 1.4rem;
    color: var(--text-color);
  }

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
    gap: 1.25rem;
    padding: 1.25rem;

    h3 {
      font-size: 1.2rem;
      text-align: center;
    }
  }
`;

export const CartActions = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;

  > a,
  > button {
    border-radius: 8px;
  }

  @media (max-width: 576px) {
    width: 100%;

    > a,
    > button {
      flex: 1 1 100%;
    }
  }
`;
