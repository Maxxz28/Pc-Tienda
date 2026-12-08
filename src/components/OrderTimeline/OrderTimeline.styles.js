import styled from 'styled-components';

const dotColor = (status) => {
  if (status === 'entregado') return 'var(--success-color)';
  if (status === 'enviado') return '#3b82f6';
  if (status === 'cancelado') return 'var(--btn-danger)';
  return '#b45309';
};

export const Timeline = styled.div`
  margin: 1rem 0;
  padding: 0.9rem 1rem;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  background-color: var(--bg-color);
`;

export const TimelineTitle = styled.p`
  margin: 0 0 0.75rem;
  font-size: 0.78rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--text-muted);
`;

export const TimelineItem = styled.div`
  position: relative;
  display: flex;
  gap: 0.75rem;
  padding-bottom: 0.85rem;

  &:last-child {
    padding-bottom: 0;
  }

  &::before {
    content: '';
    position: absolute;
    left: 5px;
    top: 15px;
    bottom: 0;
    width: 2px;
    background-color: var(--border-color);
  }

  &:last-child::before {
    display: none;
  }
`;

export const TimelineDot = styled.span`
  flex-shrink: 0;
  width: 12px;
  height: 12px;
  margin-top: 3px;
  border-radius: 50%;
  background-color: ${({ $status }) => dotColor($status)};
`;

export const TimelineInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
`;

export const TimelineStatus = styled.strong`
  color: var(--text-color);
  font-size: 0.88rem;
`;

export const TimelineDate = styled.span`
  color: var(--text-muted);
  font-size: 0.78rem;
`;
