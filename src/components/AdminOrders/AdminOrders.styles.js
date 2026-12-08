import styled from 'styled-components';

export const OrdersHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 1rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;

  h3 {
    color: var(--text-color);
    font-size: 1.3rem;
    margin: 0 0 0.25rem;
  }

  p {
    color: var(--text-muted);
    margin: 0;
    font-size: 0.9rem;
  }
`;

export const OrdersToolbar = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;

  .orders-search {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    background-color: var(--bg-color);
    border: 1px solid var(--border-color);
    border-radius: 10px;
    padding: 0.45rem 0.9rem;
    flex: 1;
    min-width: 220px;
    max-width: 380px;
    color: var(--text-muted);
  }

  .orders-search input {
    border: none;
    background: transparent;
    color: var(--text-color);
    width: 100%;
    outline: none;
    font-size: 0.9rem;
  }
`;

export const OrdersError = styled.div`
  padding: 1.25rem;
  border-radius: 10px;
  border: 1px solid rgba(239, 68, 68, 0.35);
  background-color: rgba(239, 68, 68, 0.08);
  color: var(--btn-danger);

  p {
    margin-bottom: 0.75rem;
  }
`;

export const OrdersEmpty = styled.div`
  text-align: center;
  padding: 2.5rem 1rem;
  color: var(--text-muted);
  border: 1px dashed var(--border-color);
  border-radius: 12px;

  h4 {
    color: var(--text-color);
    margin: 0 0 0.35rem;
  }

  p {
    margin: 0;
  }
`;

export const StatusBadge = styled.span`
  display: inline-block;
  padding: 0.15rem 0.6rem;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 600;
  background-color: ${({ $status }) => {
    if ($status === 'entregado') return 'rgba(34, 197, 94, 0.15)';
    if ($status === 'enviado') return 'rgba(59, 130, 246, 0.15)';
    if ($status === 'cancelado') return 'rgba(239, 68, 68, 0.15)';
    return 'rgba(245, 158, 11, 0.18)';
  }};
  color: ${({ $status }) => {
    if ($status === 'entregado') return '#166534';
    if ($status === 'enviado') return '#1d4ed8';
    if ($status === 'cancelado') return '#b91c1c';
    return '#7c2d12';
  }};

  [data-theme='dark'] & {
    color: ${({ $status }) => {
      if ($status === 'entregado') return 'var(--success-color)';
      if ($status === 'enviado') return '#93c5fd';
      if ($status === 'cancelado') return '#fca5a5';
      return '#fbbf24';
    }};
  }
`;

export const OrderModalMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-size: 0.9rem;
  color: var(--text-muted);
  margin-bottom: 1rem;

  strong {
    color: var(--text-color);
  }
`;

export const OrderProducts = styled.div`
  border-top: 1px solid var(--border-color);
  border-bottom: 1px solid var(--border-color);
  padding: 0.75rem 0;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`;

export const OrderProductRow = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  font-size: 0.9rem;
  color: var(--text-color);
`;

export const OrderSummary = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 0.75rem;
  font-weight: bold;
  font-size: 1.1rem;
  color: var(--price-color);
`;
