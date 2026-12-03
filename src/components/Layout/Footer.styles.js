import styled from 'styled-components';
import { Container } from 'react-bootstrap';

export const FooterRoot = styled.footer`
  background-color: var(--footer-bg);
  color: #d6cfcb;
  border-top: 1px solid var(--btn-primary);
  padding: 48px 0 24px;
  margin-top: auto;

  h3 {
    color: #f3e8e8;
    margin-bottom: 12px;
    margin-top: 0;
  }

  p,
  a {
    color: #d6cfcb;
    line-height: 1.7;
    margin: 0;
    text-decoration: none;
  }
`;

export const FooterContainer = styled(Container)`
  max-width: 1168px;
`;

export const FooterColumns = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 24px;
  }
`;

export const FooterColumn = styled.div`
  &:first-child p {
    max-width: 32ch;
  }

  @media (max-width: 768px) {
    &:first-child p {
      max-width: none;
    }
  }
`;

export const TeamCards = styled.div`
  display: flex;
  gap: 12px;
`;

export const TeamCard = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  background-color: rgba(255, 255, 255, 0.05);
  padding: 12px 16px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.08);

  h4 {
    margin: 0;
    color: #f3e8e8;
    font-size: 0.95rem;
  }

  p {
    margin: 0;
    font-size: 0.85rem;
    color: #a8a29e;
  }
`;

export const TeamAvatar = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(255, 255, 255, 0.1);
  color: var(--btn-primary);
  padding: 8px;
  border-radius: 50%;
`;

export const FooterBottom = styled.div`
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  margin-top: 32px;
  padding-top: 16px;
  text-align: center;
  font-size: 0.85rem;
  color: #b8b0ab;
`;
