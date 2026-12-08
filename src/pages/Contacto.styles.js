import styled from 'styled-components';

export const ContactWrapper = styled.div`
  max-width: 600px;
  margin: 0 auto;
`;

export const ContactCard = styled.div`
  background-color: var(--card-bg);
  padding: 2rem;
  border-radius: 12px;
  box-shadow: var(--card-shadow);

  @media (max-width: 576px) {
    padding: 1.25rem;
  }

  h2 {
    color: var(--text-color);
    margin-bottom: 1rem;
    text-align: center;
  }

  > p {
    color: var(--text-muted);
    text-align: center;
    margin-bottom: 2rem;
  }
`;
