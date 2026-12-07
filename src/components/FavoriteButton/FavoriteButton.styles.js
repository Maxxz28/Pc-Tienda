import styled from 'styled-components';

export const FavoriteToggle = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid var(--border-color);
  background-color: var(--card-bg);
  color: ${({ $active }) => ($active ? '#e11d48' : 'var(--text-muted)')};
  cursor: pointer;
  transition: transform 0.15s, color 0.2s, background-color 0.2s;

  &:hover {
    transform: scale(1.08);
    color: #e11d48;
    background-color: rgba(225, 29, 72, 0.08);
  }

  ${({ $floating }) => $floating && `
    position: absolute;
    top: 0.75rem;
    right: 0.75rem;
    background-color: rgba(255, 255, 255, 0.95);
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.12);
    z-index: 2;
  `}
`;
