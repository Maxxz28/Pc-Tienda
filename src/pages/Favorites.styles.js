import styled from 'styled-components';

export const FavoritesContainer = styled.div`
  max-width: 1100px;
  margin: 0 auto;
`;

export const FavoritesHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 1rem;
  margin-bottom: 2rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid var(--border-color);

  h2 {
    color: var(--text-color);
    margin-bottom: 0.5rem;
  }

  p {
    color: var(--text-muted);
    margin: 0;
  }

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

export const FavoritesGrid = styled.div`
  margin-top: 0.5rem;
`;

export const EmptyFavorites = styled.div`
  text-align: center;
  padding: 3rem 1.5rem;
  border: 1px dashed var(--border-color);
  border-radius: 10px;
  color: var(--text-muted);
  background-color: var(--card-bg);

  h3 {
    color: var(--text-color);
    margin: 0.75rem 0 0.35rem;
  }

  p {
    margin-bottom: 1.5rem;
  }
`;
