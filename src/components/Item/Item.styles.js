import styled from 'styled-components';

export const ItemCard = styled.article`
  border: 1px solid var(--border-color);
  border-radius: 8px;
  overflow: hidden;
  transition: transform 0.2s, box-shadow 0.2s;
  background-color: var(--card-bg);
  display: flex;
  flex-direction: column;
  height: 100%;
  position: relative;

  &:hover {
    transform: translateY(-5px);
    box-shadow: var(--card-shadow);
  }
`;

export const ItemImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: contain;
  padding: 1rem;
  background-color: #fff;
`;

export const ItemContent = styled.div`
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  flex: 1;
`;

export const ItemTitle = styled.h3`
  font-size: 1.1rem;
  margin: 0 0 0.5rem 0;
  color: var(--text-color);
`;

export const ItemRating = styled.div`
  display: flex;
  align-items: center;
  gap: 0.4rem;
  margin-bottom: 0.4rem;
`;

export const ItemPrice = styled.p`
  font-size: 1.25rem;
  font-weight: bold;
  color: var(--price-color);
  margin: 0 0 1rem 0;
`;

export const ItemStock = styled.p`
  font-size: 0.85rem;
  color: var(--text-muted);
  margin-bottom: 1rem;
`;

export const ItemActions = styled.div`
  margin-top: auto;
  display: flex;
  gap: 0.5rem;
`;

export const ItemButton = styled.button`
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  background-color: ${({ $variant }) => ($variant === 'ghost' ? 'transparent' : 'var(--btn-primary)')};
  color: ${({ $variant }) => ($variant === 'ghost' ? 'var(--btn-primary-strong)' : '#fff')};
  text-align: center;
  padding: 0.5rem;
  border-radius: 4px;
  text-decoration: none;
  font-weight: 500;
  font-size: 0.9rem;
  border: 1px solid var(--btn-primary);
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background-color: ${({ $variant }) =>
      $variant === 'ghost' ? 'var(--btn-primary)' : 'var(--btn-primary-hover)'};
    border-color: ${({ $variant }) =>
      $variant === 'ghost' ? 'var(--btn-primary)' : 'var(--btn-primary-hover)'};
    color: #fff;
  }
`;
