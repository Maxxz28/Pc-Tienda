import styled from 'styled-components';

export const CartContainer = styled.div`
  background-color: var(--card-bg);
  padding: 2rem;
  border-radius: 8px;
  box-shadow: var(--card-shadow);

  @media (max-width: 576px) {
    padding: 1.25rem;
  }
`;

export const CartEmpty = styled.div`
  text-align: center;
  padding: 4rem 0;

  h2 {
    margin-bottom: 2rem;
    color: var(--text-color);
    opacity: 0.7;
  }
`;

export const CartItems = styled.div`
  margin-bottom: 2rem;
`;

export const CartItem = styled.div`
  display: flex;
  align-items: center;
  padding: 1.5rem 0;
  border-bottom: 1px solid var(--border-color);
  gap: 1.5rem;

  img {
    width: 100px;
    height: 100px;
    object-fit: cover;
    border-radius: 8px;
    background-color: #fff;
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
    color: var(--text-color);
  }

  p {
    margin: 0.2rem 0;
    color: var(--text-color);
    opacity: 0.8;
  }
`;

export const ItemSubtotal = styled.p`
  font-weight: bold;
  color: var(--text-color) !important;
  opacity: 1 !important;
`;

export const CartSummary = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  background-color: var(--bg-color);
  padding: 1.5rem;
  border-radius: 8px;

  h3 {
    margin: 0;
    font-size: 1.5rem;
    color: var(--text-color);
  }

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1.5rem;
    padding: 1.25rem;
  }
`;

export const CartActions = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;

  @media (max-width: 576px) {
    width: 100%;

    > a,
    > button {
      flex: 1 1 100%;
    }
  }
`;
