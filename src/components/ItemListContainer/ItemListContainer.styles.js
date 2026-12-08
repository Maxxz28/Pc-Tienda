import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const CatalogLayout = styled.div`
  display: grid;
  grid-template-columns: 250px 1fr;
  gap: 2rem;
  margin: 0 auto;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const Sidebar = styled.aside`
  background-color: var(--card-bg);
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: var(--card-shadow);
  align-self: flex-start;
  position: sticky;
  top: 100px;

  @media (max-width: 900px) {
    position: static;
  }
`;

export const SidebarTitle = styled.h3`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.1rem;
  color: var(--text-color);
  margin-bottom: 1rem;
  font-weight: bold;
`;

export const SidebarList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const SidebarItemGroup = styled.li`
  display: flex;
  flex-direction: column;
`;

export const SidebarLink = styled.span`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--text-color);
  text-decoration: none;
  font-size: 0.95rem;
  padding: 0.5rem;
  border-radius: 4px;
  font-weight: ${({ $active }) => ($active ? 'bold' : '400')};
  transition: background-color 0.2s, color 0.2s;

  svg {
    color: var(--btn-primary);
    opacity: ${({ $active }) => ($active ? '1' : '0')};
    transform: ${({ $active }) => ($active ? 'translateX(0)' : 'translateX(-5px)')};
    transition: opacity 0.2s, transform 0.2s;
  }

  &:hover {
    background-color: rgba(128, 128, 128, 0.08);
    color: var(--text-color);
  }

  &:hover svg {
    opacity: 1;
    transform: translateX(0);
  }
`;

export const SidebarSubList = styled.ul`
  list-style: none;
  padding: 0 0 0 0.8rem;
  margin: 0.2rem 0 0.5rem 0.8rem;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  border-left: 2px solid var(--border-color);
`;

export const SidebarSubLink = styled(Link)`
  color: ${({ $active }) => ($active ? 'var(--btn-primary)' : 'var(--text-muted)')};
  text-decoration: none;
  font-size: 0.85rem;
  font-weight: ${({ $active }) => ($active ? 'bold' : '400')};
  padding: 0.3rem 0.5rem;
  border-radius: 4px;
  display: block;
  transition: color 0.2s, background-color 0.2s;

  &:hover {
    color: ${({ $active }) => ($active ? 'var(--btn-primary)' : 'var(--text-color)')};
    background-color: rgba(128, 128, 128, 0.06);
  }
`;

export const CatalogMain = styled.main`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  min-width: 0;
`;

export const CatalogHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  border-bottom: 1px solid var(--border-color);
  padding-bottom: 1rem;
  margin-bottom: 1rem;

  h2 {
    font-size: 1.8rem;
    color: var(--text-color);
    margin: 0;
  }

  @media (max-width: 900px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

export const SortWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  color: var(--text-muted);

  select {
    background-color: var(--bg-color);
    color: var(--text-color);
    border: 1px solid var(--border-color);
    padding: 0.5rem 2.25rem 0.5rem 1rem;
    border-radius: 4px;
    outline: none;
    cursor: pointer;
  }

  select:focus {
    border-color: var(--btn-primary);
    box-shadow: none;
  }
`;

export const ResultsCount = styled.p`
  color: var(--text-muted);
  font-size: 0.9rem;
  margin-bottom: 0;
`;

export const EmptyState = styled.div`
  text-align: center;
  padding: 4rem 1rem;
  background-color: var(--card-bg);
  border-radius: 8px;
  color: var(--text-muted);
`;

export const ErrorState = styled.div`
  text-align: center;
  padding: 3rem 1rem;
  background-color: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  color: var(--btn-danger);

  p {
    margin-bottom: 1.25rem;
  }
`;
