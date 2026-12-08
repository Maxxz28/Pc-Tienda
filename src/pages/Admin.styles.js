import styled from 'styled-components';
import { Table } from 'react-bootstrap';

export const AdminContainer = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: 2rem;
  background-color: var(--card-bg);
  border-radius: 12px;
  box-shadow: var(--card-shadow);

  @media (max-width: 768px) {
    padding: 1.25rem;
    margin: 1rem;
  }
`;

export const AdminHeader = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;
  text-align: left;
  margin-bottom: 2rem;
  border-bottom: 1px solid var(--border-color);
  padding-bottom: 1.5rem;

  h2 {
    font-size: 2rem;
    color: var(--text-color);
    margin-bottom: 0.5rem;
  }

  p {
    color: var(--text-muted);
    margin: 0;
  }

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

export const AdminStats = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-bottom: 1.5rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const AdminStat = styled.div`
  background-color: var(--bg-color);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  padding: 0.9rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
`;

export const StatValue = styled.span`
  font-size: 1.5rem;
  font-weight: bold;
  color: var(--btn-primary);
  line-height: 1.1;
`;

export const StatLabel = styled.span`
  font-size: 0.8rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.03em;
`;

export const AdminToolbar = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-bottom: 1rem;
`;

export const SearchWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background-color: var(--bg-color);
  border: 1px solid var(--border-color);
  border-radius: 6px;
  padding: 0.5rem 1rem;
  width: 100%;
  max-width: 340px;
  color: var(--text-muted);

  input {
    border: none;
    background: transparent;
    color: var(--text-color);
    width: 100%;
    outline: none;
    font-size: 0.95rem;
  }

  @media (max-width: 768px) {
    max-width: 100%;
  }
`;

export const AdminError = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.25rem;
  border: 1px solid rgba(239, 68, 68, 0.35);
  background-color: rgba(239, 68, 68, 0.08);
  border-radius: 8px;
  color: var(--btn-danger);

  p {
    margin: 0.25rem 0 0;
    font-size: 0.9rem;
    color: var(--text-muted);
  }

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

export const AdminEmpty = styled.div`
  text-align: center;
  padding: 3rem 1.5rem;
  border: 1px dashed var(--border-color);
  border-radius: 10px;
  color: var(--text-muted);

  h3 {
    color: var(--text-color);
    margin: 0.75rem 0 0.35rem;
  }
`;

export const EmptyActions = styled.div`
  display: flex;
  justify-content: center;
  gap: 0.75rem;
  flex-wrap: wrap;
  margin-top: 1.5rem;
`;

export const TableContainer = styled.div`
  overflow-x: auto;
`;

export const AdminTable = styled(Table)`
  background-color: var(--bg-color);
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 0;

  th,
  td {
    padding: 1rem;
    vertical-align: middle;
    color: var(--text-color);
    border-color: var(--border-color);
  }

  thead th {
    background-color: var(--card-bg);
    font-weight: bold;
  }
`;

export const TableImg = styled.img`
  width: 50px;
  height: 50px;
  object-fit: contain;
  border-radius: 4px;
  background-color: #fff;
`;

export const TableMeta = styled.span`
  font-size: 0.85rem;
  color: var(--text-muted);
`;

export const StockBadge = styled.span`
  padding: 0.2rem 0.6rem;
  border-radius: 20px;
  background-color: rgba(34, 197, 94, 0.15);
  color: var(--success-color);
  font-weight: bold;
  font-size: 0.9rem;
  ${({ $out }) => $out && 'background-color: rgba(239, 68, 68, 0.15); color: var(--btn-primary);'}
  ${({ $low }) => $low && 'background-color: rgba(245, 158, 11, 0.18); color: #b45309;'}
`;

export const Actions = styled.div`
  display: flex;
  gap: 0.5rem;
`;

export const ActionButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s, color 0.2s;
  color: ${({ $variant }) => ($variant === 'delete' ? '#f87171' : '#60a5fa')};

  &:hover:not(:disabled) {
    background-color: ${({ $variant }) =>
      $variant === 'delete' ? 'rgba(248, 113, 113, 0.1)' : 'rgba(96, 165, 250, 0.1)'};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const AdminPagination = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  margin-top: 1.5rem;
  flex-wrap: wrap;
  color: var(--text-muted);
  font-size: 0.9rem;
`;

export const PaginationButtons = styled.div`
  display: flex;
  gap: 0.5rem;
`;

export const AdminTabs = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1.25rem;
  border-bottom: 1px solid var(--border-color);
  flex-wrap: wrap;
`;

export const TabButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  background: none;
  border: none;
  border-bottom: 2px solid ${({ $active }) => ($active ? 'var(--btn-primary)' : 'transparent')};
  margin-bottom: -1px;
  padding: 0.65rem 0.9rem;
  color: ${({ $active }) => ($active ? 'var(--btn-primary)' : 'var(--text-muted)')};
  font-weight: 600;
  cursor: pointer;
  transition: color 0.2s, border-color 0.2s;

  &:hover {
    color: var(--text-color);
  }

  span {
    background-color: var(--bg-color);
    border: 1px solid var(--border-color);
    border-radius: 12px;
    padding: 0 0.45rem;
    font-size: 0.75rem;
    line-height: 1.4;
  }
`;
