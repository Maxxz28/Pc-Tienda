import styled from 'styled-components';

export const CheckoutContainer = styled.div`
  display: flex;
  gap: 2rem;
  align-items: flex-start;

  @media (max-width: 768px) {
    flex-direction: column-reverse;
    gap: 1.25rem;
  }
`;

export const CheckoutPanel = styled.section`
  background-color: var(--card-bg);
  border: 1px solid var(--border-color);
  padding: 2rem;
  border-radius: 12px;
  box-shadow: var(--card-shadow);
  flex: 1;
  width: 100%;

  ${({ $sticky }) =>
    $sticky &&
    `
    position: sticky;
    top: 96px;
    align-self: flex-start;
  `}

  h2,
  h3 {
    color: var(--text-color);
    font-size: 1.4rem;
    margin-top: 0;
    margin-bottom: 1.5rem;
    padding-bottom: 0.75rem;
    border-bottom: 1px solid var(--border-color);
  }

  .form-label {
    font-weight: 600;
  }

  @media (max-width: 768px) {
    position: static;
  }

  @media (max-width: 576px) {
    padding: 1.25rem;

    h2,
    h3 {
      font-size: 1.2rem;
      margin-bottom: 1.25rem;
    }
  }
`;

export const FormError = styled.p`
  color: var(--btn-danger);
  font-size: 0.85rem;
  margin-top: -0.2rem;
  margin-bottom: 0;
`;

export const SummaryList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

export const SummaryItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: var(--text-color);
  font-size: 0.95rem;
  gap: 1rem;
`;

export const SummaryItemTitle = styled.span`
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const SummaryTotal = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 1.3rem;
  font-weight: bold;
  color: var(--price-color);
  border-top: 1px solid var(--border-color);
  padding-top: 1rem;
  margin-bottom: 1.5rem;
`;

export const UserInfoBadge = styled.div`
  background-color: var(--bg-color);
  padding: 1rem;
  border-radius: 10px;
  margin-bottom: 1.5rem;
  font-size: 0.9rem;
  color: var(--text-muted);
  border: 1px solid var(--border-color);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
`;

export const CouponBox = styled.div`
  border-top: 1px solid var(--border-color);
  padding-top: 1rem;
  margin-bottom: 1rem;
`;

export const CouponRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--text-muted);

  input {
    flex: 1;
    min-width: 0;
  }
`;

export const CouponMessage = styled.p`
  margin: 0.5rem 0 0;
  font-size: 0.82rem;
  color: ${({ $error }) => ($error ? '#b91c1c' : '#166534')};

  [data-theme='dark'] & {
    color: ${({ $error }) => ($error ? '#fca5a5' : 'var(--success-color)')};
  }
`;

export const SummaryLine = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 0.95rem;
  color: var(--text-color);
  margin-bottom: 0.4rem;
`;

export const DiscountValue = styled.span`
  color: #166534;
  font-weight: 600;

  [data-theme='dark'] & {
    color: var(--success-color);
  }
`;
