import styled from 'styled-components';

export const CountContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 250px;
`;

export const CountControls = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: var(--bg-color);
  border-radius: 4px;
  border: 1px solid var(--border-color);
  padding: 0.2rem;
`;

export const CountButton = styled.button`
  background-color: transparent;
  border: none;
  color: var(--text-color);
  font-size: 1.5rem;
  width: 40px;
  height: 40px;
  cursor: pointer;
  border-radius: 4px;
  transition: background-color 0.2s;

  &:hover:not(:disabled) {
    background-color: var(--border-color);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const CountValue = styled.span`
  font-weight: bold;
  font-size: 1.2rem;
  color: var(--text-color);
`;
