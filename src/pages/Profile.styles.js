import styled from 'styled-components';

export const ProfileContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
`;

export const ProfileCard = styled.div`
  background-color: var(--card-bg);
  padding: 2rem;
  border-radius: 8px;
  box-shadow: var(--card-shadow);
  margin-bottom: 2rem;
`;

export const ProfileHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  border-bottom: 1px solid var(--border-color);
  padding-bottom: 1rem;
  flex-wrap: wrap;
  gap: 1rem;

  h2 {
    color: var(--text-color);
    margin: 0;
  }

  p {
    color: var(--text-muted);
    margin: 0.5rem 0 0 0;
  }
`;

export const OrdersList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const OrderCard = styled.div`
  border: 1px solid var(--border-color);
  border-radius: 6px;
  padding: 1rem;
`;

export const OrderHeader = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1rem;
  border-bottom: 1px solid var(--border-color);
  padding-bottom: 0.5rem;

  strong {
    color: var(--text-color);
  }

  span {
    color: var(--text-muted);
    font-size: 0.9rem;
  }
`;

export const OrderItems = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1rem;
`;

export const OrderItemRow = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 0.9rem;
  color: var(--text-color);
  gap: 1rem;
`;

export const OrderTotal = styled.div`
  display: flex;
  justify-content: space-between;
  font-weight: bold;
  color: var(--price-color);
  font-size: 1.1rem;
`;
