import styled, { keyframes } from 'styled-components';

const rotate = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

export const SpinnerWrapper = styled.div`
  display: ${({ $center }) => ($center ? 'flex' : 'inline-flex')};
  align-items: center;
  justify-content: ${({ $center }) => ($center ? 'center' : 'flex-start')};
  gap: 0.75rem;
  width: ${({ $center }) => ($center ? '100%' : 'auto')};
  padding: ${({ $center }) => ($center ? '2.5rem 0' : '0')};
  color: var(--text-muted);
`;

export const SpinnerRing = styled.span`
  display: inline-block;
  width: ${({ $size }) => `${$size}px`};
  height: ${({ $size }) => `${$size}px`};
  border: 3px solid var(--border-color);
  border-top-color: var(--btn-primary);
  border-radius: 50%;
  animation: ${rotate} 0.8s linear infinite;
  flex-shrink: 0;
`;

export const SpinnerLabel = styled.span`
  font-size: 0.95rem;
`;
