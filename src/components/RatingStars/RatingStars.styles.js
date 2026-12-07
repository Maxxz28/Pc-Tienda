import styled from 'styled-components';

export const StarsRow = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  color: #f59e0b;
  line-height: 1;

  .stars {
    display: inline-flex;
    gap: 0.1rem;
  }
`;

export const RatingValue = styled.span`
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--text-color);
`;

export const RatingCount = styled.span`
  font-size: 0.8rem;
  color: var(--text-muted);
`;
