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

  @media (max-width: 576px) {
    padding: 1.25rem;
  }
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

export const ProfileActions = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;

  @media (max-width: 576px) {
    width: 100%;

    > a,
    > button {
      flex: 1 1 100%;
    }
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

  @media (max-width: 576px) {
    padding: 0.85rem;
  }
`;

export const OrderHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 0.75rem;
  border-bottom: 1px solid var(--border-color);
  padding-bottom: 0.5rem;
  flex-wrap: wrap;

  strong {
    color: var(--text-color);
    display: block;
  }
`;

export const OrderDate = styled.span`
  color: var(--text-muted);
  font-size: 0.85rem;
`;

export const OrderStatus = styled.span`
  padding: 0.2rem 0.65rem;
  border-radius: 20px;
  font-size: 0.78rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.02em;
  background-color: ${({ $status }) => {
    if ($status === 'entregado') return 'rgba(34, 197, 94, 0.15)';
    if ($status === 'enviado') return 'rgba(59, 130, 246, 0.15)';
    if ($status === 'cancelado') return 'rgba(239, 68, 68, 0.15)';
    return 'rgba(245, 158, 11, 0.18)';
  }};
  color: ${({ $status }) => {
    if ($status === 'entregado') return 'var(--success-color)';
    if ($status === 'enviado') return '#3b82f6';
    if ($status === 'cancelado') return 'var(--btn-danger)';
    return '#b45309';
  }};
`;

export const OrderCustomer = styled.p`
  font-size: 0.85rem;
  color: var(--text-muted);
  margin-bottom: 0.75rem;
`;

export const OrdersEmpty = styled.div`
  text-align: center;
  padding: 2.5rem 1rem;
  color: var(--text-muted);
  border: 1px dashed var(--border-color);
  border-radius: 8px;

  h4 {
    color: var(--text-color);
    margin: 0.6rem 0 0.35rem;
    font-size: 1.1rem;
  }

  p {
    margin-bottom: 1.25rem;
  }
`;

export const OrdersError = styled.div`
  padding: 1.25rem;
  border-radius: 8px;
  border: 1px solid rgba(239, 68, 68, 0.35);
  background-color: rgba(239, 68, 68, 0.08);
  color: var(--btn-danger);

  p {
    margin-bottom: 0.75rem;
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
  flex-wrap: wrap;
  overflow-wrap: anywhere;

  > span:last-child {
    margin-left: auto;
  }
`;

export const OrderTotal = styled.div`
  display: flex;
  justify-content: space-between;
  font-weight: bold;
  color: var(--price-color);
  font-size: 1.1rem;
`;

export const OrderFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-top: 0.75rem;
  border-top: 1px solid var(--border-color);
  padding-top: 0.75rem;
`;
