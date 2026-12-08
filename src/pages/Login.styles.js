import styled from 'styled-components';

export const LoginContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 4rem 1rem;

  @media (max-width: 576px) {
    padding: 2rem 0.75rem;
  }
`;

export const LoginForm = styled.form`
  background-color: var(--card-bg);
  padding: 2.5rem;
  border-radius: 8px;
  box-shadow: var(--card-shadow);
  width: 100%;
  max-width: 400px;

  h2 {
    text-align: center;
    margin-bottom: 2rem;
    color: var(--text-color);
  }

  .form-label {
    font-weight: 500;
    color: var(--text-color);
  }

  @media (max-width: 576px) {
    padding: 1.75rem 1.25rem;

    h2 {
      font-size: 1.5rem;
      margin-bottom: 1.5rem;
    }
  }
`;

export const LoginError = styled.p`
  background-color: rgba(231, 76, 60, 0.1);
  color: var(--btn-danger);
  padding: 0.8rem;
  border-radius: 4px;
  margin-bottom: 1.5rem;
  text-align: center;
  font-weight: 500;
`;

export const LoginNotice = styled.p`
  background-color: rgba(21, 128, 61, 0.1);
  color: #166534;
  padding: 0.8rem;
  border-radius: 4px;
  margin-bottom: 1.5rem;
  text-align: center;
  font-weight: 500;

  [data-theme='dark'] & {
    color: var(--success-color);
  }
`;

export const ForgotPassword = styled.button`
  display: block;
  margin: 0 0 1.25rem auto;
  padding: 0;
  background: none;
  border: none;
  color: var(--btn-primary-strong);
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const ToggleMode = styled.p`
  text-align: center;
  margin-top: 1.5rem;
  margin-bottom: 0;
  color: var(--text-muted);
  font-size: 0.9rem;

  button {
    background: none;
    border: none;
    color: var(--btn-primary-strong);
    font-weight: bold;
    cursor: pointer;
    margin-left: 0.5rem;
  }
`;
