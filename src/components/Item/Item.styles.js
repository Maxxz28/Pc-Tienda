import styled from 'styled-components';

export const ItemCard = styled.article`
  border: 1px solid var(--border-color);
  border-radius: 12px;
  overflow: hidden;
  transition: transform 0.2s, box-shadow 0.2s, border-color 0.2s;
  background-color: var(--card-bg);
  display: flex;
  flex-direction: column;
  height: 100%;
  position: relative;

  &:hover {
    transform: translateY(-4px);
    box-shadow: var(--card-shadow);
    border-color: rgba(220, 38, 38, 0.35);
  }

  &:focus-within {
    border-color: var(--btn-primary);
  }
`;

export const ItemImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: contain;
  padding: 1.25rem;
  background: linear-gradient(180deg, #ffffff 0%, #f4eeeb 100%);
  border-bottom: 1px solid var(--border-color);
`;

export const ItemContent = styled.div`
  padding: 1.25rem 1.35rem 1.35rem;
  display: flex;
  flex-direction: column;
  flex: 1;
`;

export const ItemTitle = styled.h3`
  font-size: 1.02rem;
  font-weight: 700;
  line-height: 1.35;
  margin: 0 0 0.45rem 0;
  color: var(--text-color);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 2.7em;
`;

export const ItemRating = styled.div`
  display: flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 1.3rem;
  margin-bottom: 0.35rem;
`;

export const ItemMeta = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.1rem;
`;

export const ItemPrice = styled.p`
  font-size: 1.3rem;
  font-weight: 700;
  color: var(--price-color);
  margin: 0;
`;

export const ItemStock = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 0.2rem 0.55rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  white-space: nowrap;
  color: #166534;
  background-color: rgba(21, 128, 61, 0.1);
  border: 1px solid rgba(21, 128, 61, 0.2);

  [data-theme='dark'] & {
    color: var(--success-color);
  }

  ${({ $low }) =>
    $low &&
    `
    color: #7c2d12;
    background-color: rgba(245, 158, 11, 0.14);
    border-color: rgba(245, 158, 11, 0.3);

    [data-theme='dark'] & {
      color: #fbbf24;
      background-color: rgba(251, 191, 36, 0.12);
      border-color: rgba(251, 191, 36, 0.28);
    }
  `}

  ${({ $out }) =>
    $out &&
    `
    color: #b91c1c;
    background-color: rgba(239, 68, 68, 0.12);
    border-color: rgba(239, 68, 68, 0.28);

    [data-theme='dark'] & {
      color: #fca5a5;
      background-color: rgba(239, 68, 68, 0.16);
      border-color: rgba(239, 68, 68, 0.32);
    }
  `}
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
  background-color: ${({ $variant }) => ($variant === 'ghost' ? 'transparent' : 'var(--btn-primary-fill)')};
  color: ${({ $variant }) => ($variant === 'ghost' ? 'var(--btn-primary-strong)' : '#fff')};
  text-align: center;
  padding: 0.55rem 0.5rem;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.86rem;
  border: 1px solid
    ${({ $variant }) => ($variant === 'ghost' ? 'var(--btn-primary)' : 'var(--btn-primary-fill)')};
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background-color: ${({ $variant }) =>
      $variant === 'ghost' ? 'var(--btn-primary-fill)' : 'var(--btn-primary-fill-hover)'};
    border-color: ${({ $variant }) =>
      $variant === 'ghost' ? 'var(--btn-primary-fill)' : 'var(--btn-primary-fill-hover)'};
    color: #fff;
  }
`;
