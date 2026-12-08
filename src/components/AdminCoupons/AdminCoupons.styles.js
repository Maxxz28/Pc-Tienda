import styled from 'styled-components';

export const CouponsHeader = styled.div`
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

export const CouponForm = styled.form`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  flex-wrap: wrap;
  background-color: var(--bg-color);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  padding: 0.9rem;
  margin-bottom: 1.25rem;

  input,
  select {
    max-width: 220px;
  }

  input[name='valor'] {
    max-width: 120px;
  }
`;

export const CouponsError = styled.div`
  padding: 1.25rem;
  border-radius: 10px;
  border: 1px solid rgba(239, 68, 68, 0.35);
  background-color: rgba(239, 68, 68, 0.08);
  color: var(--btn-danger);

  p {
    margin-bottom: 0.75rem;
  }
`;

export const CouponsEmpty = styled.div`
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

export const CouponCode = styled.strong`
  color: var(--text-color);
  font-family: Consolas, 'Courier New', monospace;
  letter-spacing: 0.04em;
`;

export const CouponStatus = styled.span`
  display: inline-block;
  padding: 0.15rem 0.6rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  background-color: ${({ $active }) => ($active ? 'rgba(34, 197, 94, 0.15)' : 'rgba(239, 68, 68, 0.15)')};
  color: ${({ $active }) => ($active ? '#166534' : '#b91c1c')};

  [data-theme='dark'] & {
    color: ${({ $active }) => ($active ? 'var(--success-color)' : '#fca5a5')};
  }
`;
