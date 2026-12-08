import styled from 'styled-components';

export const CustomersHeader = styled.div`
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

export const CustomersToolbar = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background-color: var(--bg-color);
  border: 1px solid var(--border-color);
  border-radius: 10px;
  padding: 0.45rem 0.9rem;
  margin-bottom: 1rem;
  max-width: 380px;
  color: var(--text-muted);

  input {
    border: none;
    background: transparent;
    color: var(--text-color);
    width: 100%;
    outline: none;
    font-size: 0.9rem;
  }
`;

export const CustomersError = styled.div`
  padding: 1.25rem;
  border-radius: 10px;
  border: 1px solid rgba(239, 68, 68, 0.35);
  background-color: rgba(239, 68, 68, 0.08);
  color: var(--btn-danger);

  p {
    margin-bottom: 0.75rem;
  }
`;

export const CustomersEmpty = styled.div`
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

export const RoleBadge = styled.span`
  display: inline-block;
  padding: 0.15rem 0.6rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  background-color: ${({ $admin }) => ($admin ? 'rgba(37, 99, 235, 0.14)' : 'rgba(148, 163, 184, 0.2)')};
  color: ${({ $admin }) => ($admin ? '#1d4ed8' : 'var(--text-muted)')};

  [data-theme='dark'] & {
    color: ${({ $admin }) => ($admin ? '#93c5fd' : 'var(--text-muted)')};
  }
`;

export const CustomerName = styled.strong`
  color: var(--text-color);
`;
